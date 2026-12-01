import { permanentRedirect, notFound } from 'next/navigation';
import { getExamBySlug } from '@/lib/examsData';

export default async function LegacyExamRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);

  if (!exam) {
    notFound();
  }

  permanentRedirect(`/${exam.slug}`);
}
