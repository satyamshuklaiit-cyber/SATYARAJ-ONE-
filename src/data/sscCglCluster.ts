import { SscCglClusterArticle } from '@/types/editorial';
import { SSC_CGL_CLUSTER_PART_1 } from './sscCglClusterPart1';
import { SSC_CGL_CLUSTER_PART_2 } from './sscCglClusterPart2';

export const SSC_CGL_CLUSTER_ARTICLES: SscCglClusterArticle[] = [
  ...SSC_CGL_CLUSTER_PART_1,
  ...SSC_CGL_CLUSTER_PART_2,
].sort((a, b) => a.order - b.order);

export function findSscCglArticle(slug = ''): SscCglClusterArticle | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return SSC_CGL_CLUSTER_ARTICLES.find((a) => a.slug === normalized);
}

export function sscCglArticlePath(slug = ''): string {
  return slug ? `/guides/ssc-cgl/${slug}` : '/guides/ssc-cgl';
}
