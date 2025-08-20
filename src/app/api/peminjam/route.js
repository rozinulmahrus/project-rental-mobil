import { NextResponse, NextRequest } from "next/server";
import { getData, postData } from "../../../../firebase/service";
export async function GET(request = NextRequest) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;
  const filter = {
    filter: searchParams.get("filter"),
    search: searchParams.get("search"),
  };
  console.log(filter);
  let response;
  await getData("peminjam", filter)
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
  console.log(req);
  await postData("peminjam", req)
    .then((res) => {
      response = { status: 200, data: res };
    })
    .catch((e) => {
      response = { error: e };
    });
  return NextResponse.json(response);
}
