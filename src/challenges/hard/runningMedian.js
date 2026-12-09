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
  var newArray = Array.from({ length: array.length + 1 }, (_, i) => array[i]);

  if (array.length == 0) {
    return [item]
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
  } else {

  }

  var result = []

  var pivot = Math.ceil(array.length / 2)
  if (item < array[pivot]) {
    result = mySort(item, array.slice(0, pivot)).concat(array.slice(pivot))
  } else {
    result = array.slice(0, pivot).concat(mySort(item, array.slice(pivot)))
  }


  return result
}

export function runningMedian(stream) {
  var sortedList = [stream[0]]
  var medians = [stream[0]]

  if (!stream.length) return []


  for (let index = 1; index < stream.length; index++) {
    const element = stream[index];
    sortedList = mySort(element, sortedList)
    var median = getMedian(sortedList)

    if (!isNaN(median) && median !== undefined) {
      medians.push(median)
    }
  }

  return medians

}

