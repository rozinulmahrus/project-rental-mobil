import { NextResponse, NextRequest } from "next/server";
import { deleteData, updateData } from "../../../../../firebase/service";

export async function PUT(request = NextRequest, { params }) {
  let req;
  let response;
  const slug = params.slug;
  req = await request.json();
  await updateData("peminjaman", slug, req)
    .then((res) => {
      response = res;
    })
    .catch((e) => {
      response = { error: e };
    });
  return NextResponse.json(response);
}
