import { Metadata } from 'next';
import { installDeferChunks } from '@/lib/defer-chunks';

// Makes Next emit its JS chunk <script> tags through the deferred loader (see
// src/lib/defer-chunks.ts). This call covers `next build`, which prerenders the
// pages; a running server installs the same patch earlier, in src/instrumentation.ts.
installDeferChunks();

export const metadata: Metadata = {
  metadataBase: new URL('https://www.yogagarhi.com'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  installDeferChunks();
  return children;
}
