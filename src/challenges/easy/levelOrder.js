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

export function levelOrder(root) {
  var queue = [];
  var orderStack = []


  if (root) {
    queue.push(root)
    orderStack.push(root.data)
  }

  while (queue.length) {
    var node = queue.shift()

    if (node.left) {
      orderStack.push(node.left.data)
      queue.push(node.left)
    }

    if (node.right) {
      orderStack.push(node.right.data)
      queue.push(node.right)
    }

  }

  return orderStack.join(" ");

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
  //process.stdout.write(orderStack.join(" "));
}