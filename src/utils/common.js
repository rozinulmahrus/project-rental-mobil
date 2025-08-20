export const handleFormatCurrency = (val) => {
  let currency = `${val}`;
  if (currency.includes(",")) {
    return currency;
  } else if (currency.includes("-")) {
    let formatted = currency
      .replace(/\D/g, "-")
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return formatted;
  } else {
    let formatted = currency
      .replace(/\D/g, "")
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return formatted;
  }
};

export function dataURLtoFile(dataurl, filename, ext) {
  let bstr = Buffer.from(dataurl, "base64"),
    n = bstr.length,
    u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr[n];
  }
  if (ext === "pdf") {
    return new File([u8arr], filename + "." + ext, { type: "application/pdf" });
  } else {
    return new File([u8arr], filename + "." + ext, {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
  }
}
