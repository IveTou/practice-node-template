function getMedian(array) {
  var isOdd = array.length % 2 > 0

  if (isOdd) {
    return array[Math.ceil(array.length / 2) - 1]
  }

  var leftIndex = (array.length / 2) - 1
  var rightIndex = array.length / 2

  var median = (array[leftIndex] + array[rightIndex]) / 2

  return median
}

function mySort(item, array) {
  var newArray = Array.from({ length: n + 1 }, (_, i) => array[i]);
  if (array.length === 0) {
    newArray[0] = item
    return newArray
  }

  if (array.length === 1) {
    if (item > newArray[0]) {
      newArray[1] = item
      return newArray
    } else {
      newArray[1] = newArray[0]
      newArray[0] = item
      return newArray
    }
  }

  var pivot = Math.ceil(array.length / 2) - 1
  var left = mySort(newArray.slice(0, pivot))
  var right = mySort(newArray.slice(pivot))


  return left.concat(right)
}

export function runningMedian(stream) {
  var sortedList = []
  var medians = []


  for (let index = 0; index < stream.length; index++) {
    const element = stream[index];
    sortedList.push(element)
    sortedList.sort((a, b) => a - b)
    var median = getMedian(sortedList)

    if (!isNaN(median) && median !== undefined) {
      medians.push(median)
    }
  }

  return medians

}

