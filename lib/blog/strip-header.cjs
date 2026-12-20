// Metadata is read by gray-matter. Keep the YAML block out of the MDX body.
module.exports = function stripHeader() {
  return (tree, file) => {
    const block = /^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.exec(String(file))
    if (!block) return
    tree.children = tree.children.filter(node => (node.position?.start.offset ?? Infinity) >= block[0].length)
  }
}
