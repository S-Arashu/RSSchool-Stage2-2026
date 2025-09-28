function createElement(tag, nameForClass, elemForInsert) {
  const elem = document.createElement(tag);
  elem.classList.add(nameForClass);
  elemForInsert.append(elem);
  return elem;
}

export default createElement;
