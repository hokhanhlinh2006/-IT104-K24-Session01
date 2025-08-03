function hopHaiMang(mang1, mang2) {
  let ketQua = [];
  let i = 0, j = 0;
  while (i < mang1.length && j < mang2.length) {
    if (mang1[i] < mang2[j]) {
      ketQua.push(mang1[i]);
      i++;
    } else {
      ketQua.push(mang2[j]);
      j++;
    }
  }
  while (i < mang1.length) {
    ketQua.push(mang1[i]);
    i++;
  }
  while (j < mang2.length) {
    ketQua.push(mang2[j]);
    j++;
  }
  console.log(ketQua);
  return ketQua;
}