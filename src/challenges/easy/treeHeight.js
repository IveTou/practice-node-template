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

/* head ends */

/*
    Node is defined as
    var Node = function(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
*/

// This is a "method-only" submission.
// You only need to complete this method.

export function treeHeight(root) {
  if (root == null) {
    return "0";
  } else if (root.left == null && root.right == null) {
    return "0";
  }
  var leftNodeHeight = treeHeight(root.left)
  var rightNodeHeight = treeHeight(root.right)

  var height = Math.max(parseInt(leftNodeHeight), parseInt(rightNodeHeight)) + 1;
  return height.toString();
}

export function heightFromValues(values) {
  var tree = new Tree();
  for (var i = 0; i < values.length; i++) {
    tree.root = tree.insert(tree.root, values[i]);
  }
  return treeHeight(tree.root);
}

export function solution() {

  var tree = new Tree();
  var treeArray = [3, 1, 7, 5, 4];

  for (var i = 0; i < treeArray.length; i++) {
    tree.root = tree.insert(tree.root, treeArray[i]);
  }

  var height = treeHeight(tree.root);
  return height;
}
