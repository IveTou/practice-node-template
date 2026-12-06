var Tree = function () {
  this.root = null;
}

Tree.prototype.insert = function (node, data) {
  if (node == null) {
    node = new Node(data);
  }
  else if (data < node.data) {
    node.left = this.insert(node.left, data);
  }
  else {
    node.right = this.insert(node.right, data);
  }

  return node;
}

var Node = function (data) {
  this.data = data;
  this.left = null;
  this.right = null;
}

// Implementar com fila
function traversal(root, queue) {
  if (root) {

    if (root.left) {
      queue.push(root.left.data)
    }
    if (root.right) {
      queue.push(root.right.data)
    }


    if (root.left) traversal(root.left, queue)
    if (root.right) traversal(root.right, queue)
  } else {
    return
  }
}

export function levelOrder(root) {
  var queue = [];

  if (root) {
    queue.push(root.data)
    traversal(root, queue)
  }

  return queue.join(" ");

}

export function levelOrderFromTree(values) {
  var tree = new Tree();
  for (var i = 0; i < values.length; i++) {
    tree.root = tree.insert(tree.root, values[i]);
  }
  return levelOrder(tree.root);
}

export function solution() {
  var tree = new Tree();
  var treeArray = [1, 2, 5, 3, 6, 4];

  for (var i = 0; i < treeArray.length; i++) {
    tree.root = tree.insert(tree.root, treeArray[i]);
  }

  levelOrder(tree.root);
}