function tronmangsapxep(m1, m2) {
  let i = 0, j = 0, kq = [];
  while (i < m1.length && j < m2.length) {
    if (m1[i] < m2[j]) {
      kq.push(m1[i++]);
    } else {
      kq.push(m2[j++]);
    }
  }
  return kq.concat(m1.slice(i)).concat(m2.slice(j));
}
const ketQua = tronmangsapxep([1, 2, 3, 5, 9], [4, 6, 7, 8]);
console.log(ketQua);