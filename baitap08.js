function chenMang(mang1, mang2, viTri) {
  if (viTri < 0 || viTri > mang1.length) {
    console.error("Vi tri khong hop le");
    return;
  }
  const ketQua = [
    ...mang1.slice(0, viTri),
    ...mang2,
    ...mang1.slice(viTri)
  ];
  console.log(ketQua);
  return ketQua;
}