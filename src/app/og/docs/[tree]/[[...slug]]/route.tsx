import {
  docTrees,
  getPageImage,
  getTree,
  type DocPage,
} from '@/lib/source';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { appName } from '@/lib/shared';
import fs from 'fs';
import path from 'path';

export const revalidate = false;

const avatarBase64 = `data:image/svg+xml;base64,${Buffer.from(
  fs.readFileSync(path.join(process.cwd(), 'public/avatar.svg'))
).toString('base64')}`;

function OgImage({ title, description, site, color }: { title: string; description?: string; site?: string; color?: string }) {
  const accent = color || '#6366f1';
  const background = '#ffffff';
  const textPrimary = '#0f172a';
  const textSecondary = '#475569';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        backgroundColor: background,
        color: textPrimary,
        padding: '64px',
        position: 'relative',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '48px',
        }}
      >
        {/* Avatar 图标 + Docs 文字 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {/* 分隔线 */}
        <div
          style={{
            width: '6px',
            height: '60px',
            backgroundColor: accent,
            borderRadius: '2px',
          }}
        />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatarBase64}
        width={72}
        height={72}
        alt="Avatar"
        style={{
          objectFit: 'contain',
        }}
      />
          <span
            style={{
              fontSize: '40px',
              fontWeight: 800,
              color: textPrimary,
              letterSpacing: '-0.02em',
            }}
          >
            Docs
          </span>
        </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          flex: 1,
          justifyContent: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '72px',
            fontWeight: 800,
            lineHeight: 1.1,
            margin: 0,
            color: textPrimary,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h1>
        {description && (
          <p
            style={{
              fontSize: '36px',
              lineHeight: 1.4,
              margin: 0,
              color: textSecondary,
              maxWidth: '900px',
            }}
          >
            {description}
          </p>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '16px',
          marginTop: 'auto',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '6px',
            backgroundColor: accent,
            borderRadius: '3px',
          }}
        />
        <span
          style={{
            fontSize: '24px',
            fontWeight: 500,
            color: textSecondary,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          Documentation
        </span>
      </div>
    </div>
  );
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ tree: string; slug?: string[] }> },
) {
  const { tree: treeName, slug } = await params;
  const tree = getTree(treeName);
  if (!tree) notFound();

  const page = tree.source.getPage(slug?.slice(0, -1)) as unknown as DocPage | undefined;
  if (!page) notFound();

  return new ImageResponse(
    <OgImage
      title={page.data.title}
      description={page.data.description}
      site={appName}
      color={tree.color}
    />,
    {
      width: 1200,
      height: 630,
    },
  );
}

export function generateStaticParams() {
  return Object.values(docTrees).flatMap((tree) =>
    tree.source.getPages().map((page) => ({
      tree: tree.name,
      slug: getPageImage(tree, page as unknown as DocPage).segments,
    })),
  );
}