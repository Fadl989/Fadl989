const fs = require('fs');
const path = require('path');

const PODS_PATH = path.join(process.cwd(), 'config', 'pods.json');

function getPods() {
  const raw = fs.readFileSync(PODS_PATH, 'utf8');
  const parsed = JSON.parse(raw);
  return parsed.pods || [];
}

function getPodsBySlug(slug) {
  return getPods().filter((pod) => (pod.articleSlugs || []).includes(slug));
}

module.exports = {
  getPods,
  getPodsBySlug
};
