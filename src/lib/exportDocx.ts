import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  LevelFormat,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  WidthType,
  type IParagraphOptions,
  type ISectionOptions,
  type ParagraphChild,
} from 'docx';
import { toString } from 'mdast-util-to-string';
import type {
  Blockquote,
  Code,
  Content,
  Delete,
  Emphasis,
  Heading,
  InlineCode,
  Link,
  List,
  ListItem,
  Paragraph as MdParagraph,
  PhrasingContent,
  Root,
  Strong,
  Table as MdTable,
  TableCell as MdTableCell,
  Text,
  ThematicBreak,
} from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

import { buildFilename, downloadBlob } from './download';

type DocxBlock = Paragraph | Table;
type AlignmentValue = (typeof AlignmentType)[keyof typeof AlignmentType];
type HeadingValue = (typeof HeadingLevel)[keyof typeof HeadingLevel];
type TableAlign = NonNullable<MdTable['align']>[number] | null | undefined;

interface ExportDocxOptions {
  markdown: string;
  title: string;
}

interface TextStyle {
  bold?: boolean;
  italics?: boolean;
  strike?: boolean;
  code?: boolean;
}

const INDENT_STEP = 720;

function createTextRun(text: string, style: TextStyle = {}, withBreak = false): TextRun {
  return new TextRun({
    text,
    break: withBreak ? 1 : 0,
    bold: style.bold,
    italics: style.italics,
    strike: style.strike,
    font: style.code ? 'Courier New' : undefined,
    shading: style.code
      ? {
          fill: 'EEF3FA',
          color: 'auto',
        }
      : undefined,
  });
}

function createHyperlink(url: string, children: ParagraphChild[]): ExternalHyperlink {
  return new ExternalHyperlink({
    link: url,
    children:
      children.length > 0
        ? children
        : [
            new TextRun({
              text: url,
              style: 'Hyperlink',
            }),
          ],
  });
}

function phrasingToChildren(nodes: PhrasingContent[], style: TextStyle = {}): ParagraphChild[] {
  const children: ParagraphChild[] = [];

  const pushText = (value: string, nextStyle: TextStyle, withBreak = false) => {
    if (!value && !withBreak) {
      return;
    }

    children.push(createTextRun(value, nextStyle, withBreak));
  };

  const visit = (node: PhrasingContent, nextStyle: TextStyle): void => {
    switch (node.type) {
      case 'text': {
        const textNode = node as Text;
        const lines = textNode.value.split('\n');
        lines.forEach((line, index) => {
          pushText(line, nextStyle, index > 0);
        });
        break;
      }
      case 'strong': {
        (node as Strong).children.forEach((child) => visit(child, { ...nextStyle, bold: true }));
        break;
      }
      case 'emphasis': {
        (node as Emphasis).children.forEach((child) => visit(child, { ...nextStyle, italics: true }));
        break;
      }
      case 'delete': {
        (node as Delete).children.forEach((child) => visit(child, { ...nextStyle, strike: true }));
        break;
      }
      case 'inlineCode': {
        const inlineCode = node as InlineCode;
        pushText(inlineCode.value, { ...nextStyle, code: true });
        break;
      }
      case 'link': {
        const linkNode = node as Link;
        children.push(createHyperlink(linkNode.url, phrasingToChildren(linkNode.children, nextStyle)));
        break;
      }
      case 'break': {
        pushText('', nextStyle, true);
        break;
      }
      default: {
        break;
      }
    }
  };

  nodes.forEach((node) => visit(node, style));

  return children.length > 0 ? children : [new TextRun('')];
}

function paragraphFromMarkdown(node: MdParagraph, options: Partial<IParagraphOptions> = {}): Paragraph {
  return new Paragraph({
    spacing: { after: 180, line: 360 },
    ...options,
    children: phrasingToChildren(node.children),
  });
}

function headingLevel(depth: number): HeadingValue {
  switch (depth) {
    case 1:
      return HeadingLevel.HEADING_1;
    case 2:
      return HeadingLevel.HEADING_2;
    case 3:
      return HeadingLevel.HEADING_3;
    case 4:
      return HeadingLevel.HEADING_4;
    default:
      return HeadingLevel.HEADING_5;
  }
}

function blocksToDocx(nodes: Content[], depth = 0): DocxBlock[] {
  return nodes.flatMap((node) => blockToDocx(node, depth));
}

function blockToDocx(node: Content, depth = 0): DocxBlock[] {
  switch (node.type) {
    case 'heading': {
      const heading = node as Heading;
      return [
        new Paragraph({
          heading: headingLevel(heading.depth),
          spacing: { before: heading.depth === 1 ? 0 : 240, after: 140 },
          children: phrasingToChildren(heading.children),
        }),
      ];
    }
    case 'paragraph':
      return [paragraphFromMarkdown(node as MdParagraph)];
    case 'list':
      return listToDocx(node as List, depth);
    case 'blockquote':
      return blockquoteToDocx(node as Blockquote, depth);
    case 'code':
      return codeBlockToDocx(node as Code, depth);
    case 'table':
      return [tableToDocx(node as MdTable)];
    case 'thematicBreak':
      return [thematicBreakToDocx(node as ThematicBreak)];
    default:
      return [];
  }
}

function listToDocx(list: List, depth: number): DocxBlock[] {
  return list.children.flatMap((item, index) => listItemToDocx(item, list, depth, index));
}

function listItemToDocx(item: ListItem, list: List, depth: number, index: number): DocxBlock[] {
  const blocks: DocxBlock[] = [];
  const itemIndent = INDENT_STEP * (depth + 1);
  const isTask = typeof item.checked === 'boolean';
  const taskPrefix = item.checked ? '☑ ' : '☐ ';
  let consumedLeadParagraph = false;

  item.children.forEach((child) => {
    if (child.type === 'paragraph') {
      const paragraphNode = child as MdParagraph;
      const leadChildren = phrasingToChildren(paragraphNode.children);

      if (!consumedLeadParagraph) {
        consumedLeadParagraph = true;

        blocks.push(
          new Paragraph({
            spacing: { after: 120, line: 340 },
            indent: isTask ? { left: itemIndent, hanging: 0 } : undefined,
            bullet: !list.ordered && !isTask ? { level: Math.min(depth, 3) } : undefined,
            numbering:
              list.ordered && !isTask
                ? {
                    reference: 'markdown-numbering',
                    level: Math.min(depth, 3),
                  }
                : undefined,
            children: isTask
              ? [createTextRun(taskPrefix), ...leadChildren]
              : leadChildren,
          }),
        );
        return;
      }

      blocks.push(
        new Paragraph({
          spacing: { after: 120, line: 340 },
          indent: { left: itemIndent + INDENT_STEP / 2 },
          children: leadChildren,
        }),
      );
      return;
    }

    if (child.type === 'list') {
      blocks.push(...listToDocx(child as List, depth + 1));
      return;
    }

    blocks.push(...blockToDocx(child, depth + 1));
  });

  if (!consumedLeadParagraph) {
    blocks.push(
      new Paragraph({
        spacing: { after: 120 },
        bullet: !list.ordered ? { level: Math.min(depth, 3) } : undefined,
        numbering:
          list.ordered && !isTask
            ? {
                reference: 'markdown-numbering',
                level: Math.min(depth, 3),
              }
            : undefined,
        children: [new TextRun(list.ordered ? `${index + 1}.` : '•')],
      }),
    );
  }

  return blocks;
}

function blockquoteToDocx(node: Blockquote, depth: number): DocxBlock[] {
  const quoteOptions: Partial<IParagraphOptions> = {
    border: {
      left: {
        color: 'D0D8E8',
        space: 14,
        style: BorderStyle.SINGLE,
        size: 10,
      },
    },
    shading: {
      fill: 'F8FAFD',
      color: 'auto',
    },
    indent: {
      left: INDENT_STEP / 2 + depth * 180,
    },
    spacing: {
      after: 140,
      before: 40,
      line: 340,
    },
  };

  return node.children.flatMap((child) => {
    switch (child.type) {
      case 'paragraph':
        return [paragraphFromMarkdown(child as MdParagraph, quoteOptions)];
      case 'heading': {
        const heading = child as Heading;
        return [
          new Paragraph({
            ...quoteOptions,
            heading: headingLevel(heading.depth),
            children: phrasingToChildren(heading.children),
          }),
        ];
      }
      case 'list':
        return listToDocx(child as List, depth + 1);
      case 'code':
        return codeBlockToDocx(child as Code, depth + 1);
      case 'table':
        return [tableToDocx(child as MdTable)];
      case 'thematicBreak':
        return [thematicBreakToDocx(child as ThematicBreak)];
      default:
        return [];
    }
  });
}

function codeBlockToDocx(node: Code, depth: number): DocxBlock[] {
  const language = node.lang ? `${node.lang.toUpperCase()} · código` : 'Bloque de código';
  const indent = depth > 0 ? { left: INDENT_STEP * (depth + 0.5) } : undefined;
  const lines = node.value.split('\n');

  return [
    new Paragraph({
      indent,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: language,
          allCaps: true,
          bold: true,
          size: 18,
          color: '475569',
        }),
      ],
    }),
    ...lines.map(
      (line) =>
        new Paragraph({
          indent,
          spacing: { after: 0, line: 320 },
          shading: {
            fill: 'F3F6FB',
            color: 'auto',
          },
          border: {
            top: {
              color: 'E2E8F0',
              style: BorderStyle.SINGLE,
              size: 6,
            },
            bottom: {
              color: 'E2E8F0',
              style: BorderStyle.SINGLE,
              size: 6,
            },
            left: {
              color: 'E2E8F0',
              style: BorderStyle.SINGLE,
              size: 6,
            },
            right: {
              color: 'E2E8F0',
              style: BorderStyle.SINGLE,
              size: 6,
            },
          },
          children: [
            new TextRun({
              text: line || ' ',
              font: 'Courier New',
            }),
          ],
        }),
    ),
    new Paragraph({
      spacing: { after: 180 },
      children: [new TextRun('')],
    }),
  ];
}

function alignmentForCell(value: TableAlign): AlignmentValue | undefined {
  switch (value) {
    case 'center':
      return AlignmentType.CENTER;
    case 'right':
      return AlignmentType.RIGHT;
    default:
      return AlignmentType.LEFT;
  }
}

function cellParagraphs(cell: MdTableCell, align: AlignmentValue | undefined): Paragraph[] {
  if (cell.children.length === 0) {
    return [new Paragraph('')];
  }

  return [
    new Paragraph({
      alignment: align,
      spacing: { after: 0, line: 320 },
      children:
        cell.children.length > 0
          ? phrasingToChildren(cell.children as PhrasingContent[])
          : [new TextRun(toString(cell))],
    }),
  ];
}

function tableToDocx(table: MdTable): Table {
  const rows = table.children.map((row, rowIndex) => {
    return new TableRow({
      tableHeader: rowIndex === 0,
      children: row.children.map((cell, cellIndex) => {
        const align = alignmentForCell(table.align?.[cellIndex]);

        return new TableCell({
          width: {
            size: 100 / Math.max(row.children.length, 1),
            type: WidthType.PERCENTAGE,
          },
          shading:
            rowIndex === 0
              ? {
                  fill: 'F8FBFF',
                  color: 'auto',
                }
              : undefined,
          children: cellParagraphs(cell as MdTableCell, align),
        });
      }),
    });
  });

  return new Table({
    width: {
      size: 100,
      type: WidthType.PERCENTAGE,
    },
    layout: TableLayoutType.AUTOFIT,
    rows,
  });
}

function thematicBreakToDocx(_node: ThematicBreak): Paragraph {
  return new Paragraph({
    spacing: { before: 180, after: 180 },
    border: {
      bottom: {
        color: 'D6DEEA',
        style: BorderStyle.SINGLE,
        size: 8,
      },
    },
    children: [new TextRun('')],
  });
}

function buildDocument(markdown: string, title: string): Document {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown) as Root;

  const section: ISectionOptions = {
    properties: {},
    children: blocksToDocx(tree.children),
  };

  return new Document({
    creator: 'mkLive',
    title,
    description: 'Documento exportado desde Markdown',
    sections: [section],
    numbering: {
      config: [
        {
          reference: 'markdown-numbering',
          levels: Array.from({ length: 4 }, (_, level) => ({
            level,
            format: LevelFormat.DECIMAL,
            text: `%${level + 1}.`,
            alignment: AlignmentType.START,
            style: {
              paragraph: {
                indent: {
                  left: INDENT_STEP * (level + 1),
                  hanging: 280,
                },
              },
            },
          })),
        },
      ],
    },
  });
}

export async function exportMarkdownAsDocx({ markdown, title }: ExportDocxOptions): Promise<void> {
  const document = buildDocument(markdown, title);
  const blob = await Packer.toBlob(document);
  downloadBlob(blob, buildFilename(title, 'docx'));
}
