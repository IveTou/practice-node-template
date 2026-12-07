function getOperation(query) {
  const [operation, value] = query
  if (operation === "add") return ["add", value]
  if (operation === "find") return ["find", value]
  return null
}

function find(term, data) {
  if (!term) return 0
  if (!data || !data.length) return 0

  return data.reduce((acc, curr) => {
    if (term.length > curr.length) return acc
    if (term.length === curr.length && term === curr) return acc = acc + 1
    if (curr.startsWith(term)) return acc = acc + 1
    return acc
  }, 0)
}

const OPERATIONS = {
  ADD: "add",
  FIND: "find"
}

export function contacts(queries) {
  var contactArray = []
  var searchResponse = []

  for (let index = 0; index < queries.length; index++) {
    var [operation, value] = getOperation(queries[index])
    switch (operation) {
      case OPERATIONS.ADD:
        contactArray.push(value)
        break;
      case OPERATIONS.FIND:
        var result = find(value, contactArray)
        searchResponse.push(result)
        break;

      default:
        break;
    }
  }

  return searchResponse
}


export function solution() {
  const queries = [["add", "hack"], ["add", "hackerrank"], ["find", "hac"], ["find", "hak"]];

  var result = contacts(queries)// [2, 0);
  console.log(result)
  return result
}