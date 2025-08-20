import { NextResponse, NextRequest } from "next/server";
import { deleteData, updateData } from "../../../../../firebase/service";

export async function DELETE(request = NextRequest, { params }) {
  const slug = params.slug;
  let response;
  await deleteData("peminjam", slug)
    .then((res) => {
      response = res;
    })
    .catch((e) => {
      response = { error: e };
    });
  return NextResponse.json(response);
}

export async function PUT(request = NextRequest, { params }) {
  let req;
  let response;
  const slug = params.slug;
  console.log(slug);
  req = await request.json();
  await updateData("peminjam", slug, req)
    .then((res) => {
      response = res;
    })
    .catch((e) => {
      response = { error: e };
    });
  return NextResponse.json(response);
}
