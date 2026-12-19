// Turns markdown links like [oven cleaner](amzn:heavy duty oven cleaner) into
// tagged amazon.ca search links marked as sponsored.
import { visit } from 'unist-util-visit';
export const AMAZON_TAG = 'zillionstor0a-20';
export default function rehypeAmazon() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      const href = node.tagName === 'a' && node.properties?.href;
      if (typeof href !== 'string' || !href.startsWith('amzn:')) return;
      const q = decodeURIComponent(href.slice(5));
      node.properties.href = `https://www.amazon.ca/s?k=${encodeURIComponent(q)}&tag=${AMAZON_TAG}`;
      node.properties.target = '_blank';
      node.properties.rel = ['sponsored', 'nofollow', 'noopener'];
    });
  };
}
