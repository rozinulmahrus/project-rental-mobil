import { NextResponse, NextRequest } from "next/server";
import { getData, postData } from "../../../../firebase/service";
export async function GET(request = NextRequest) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;
  const filter = {
    filter: searchParams.get("filter"),
    search: searchParams.get("search"),
  };
  let response;
  await getData("mobil", filter)
    .then((res) => {
      response = { statusCode: 200, data: res };
    })
    .catch((error) => {
      response = { error };
    });
  return NextResponse.json(response);
}

export async function POST(request = NextRequest) {
  let req;
  let response;
  req = await request.json();
  const filter = { where: "platNomor", value: req.platNomor };
  console.log(filter);
  await postData("mobil", req, filter)
    .then((res) => {
      response = res;
    })
    .catch((e) => {
      response = { error: e };
    });

  if (response === "duplicate") {
    return NextResponse.json(
      { response },
      { status: 409, statusText: "duplicate" }
    );
  } else {
    return NextResponse.json({ response });
  }
}
