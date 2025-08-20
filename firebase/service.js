import firebaseInit from "./firebase";
import {
  collection,
  getDocs,
  getFirestore,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
  startAt,
  endAt,
  orderBy,
  query,
  where,
  onSnapshot,
  getDoc,
} from "firebase/firestore";

export async function getData(collectionName, filter) {
  console.log(filter);
  const db = getFirestore(firebaseInit);
  const docRef = collection(db, collectionName);
  let res;
  if (
    filter.filter !== null &&
    filter.search !== null &&
    filter.filter !== "undefined" &&
    filter.search !== "undefined"
  ) {
    const key = filter.filter;
    const value =
      filter.search === "true"
        ? JSON.parse(filter.search)
        : filter.search === "false"
        ? JSON.parse(filter.search)
        : filter.search;
    let q;
    if (key === "documentId") {
      console.log("masuk");
      q = doc(db, collectionName, value);
      await getDoc(q)
        .then((snapshot) => {
          console.log(snapshot.data());
          res = snapshot.data();
        })
        .catch((e) => {
          res = { error: e };
        });
    } else {
      q = query(docRef, where(key, "==", value));
      await getDocs(q)
        .then((snapshot) => {
          res = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
        })
        .catch((e) => {
          res = { error: e };
        });
    }
  } else {
    // const query = query(docRef, orderBy)
    // const query = docRef
    //   .where(filter[0], ">=", filter[1])
    //   .where(filter[0], "<=", filter[1] + "\uf8ff");
    await getDocs(docRef)
      .then((snapshot) => {
        res = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
      })
      .catch((e) => {
        res = { error: e };
      });
  }
  return res;
}

export async function postData(collectionName, data, filter) {
  const db = getFirestore(firebaseInit);
  let res;
  const docRef = collection(db, collectionName);

  if (filter !== undefined) {
    let checkData;
    const q = query(docRef, where(filter.where, "==", filter.value));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      checkData = doc.data();
    });
    if (checkData === undefined) {
      console.log("gas");
      await addDoc(docRef, data)
        .then(() => {
          res = docRef.id;
        })
        .catch((e) => {
          res = { error: e };
          console.log(e);
        });
    } else {
      res = "duplicate";
    }
  } else {
    await addDoc(docRef, data)
      .then(() => {
        res = docRef.id;
      })
      .catch((e) => {
        res = { error: e };
        console.log(e);
      });
  }
  console.log(res);
  return res;
}

export async function deleteData(collectionName, id) {
  const db = getFirestore(firebaseInit);
  const param = id;
  const docRef = doc(db, collectionName, param);
  let res;
  await deleteDoc(docRef)
    .then(() => {
      res = { statusCode: 200, id: param };
    })
    .catch((e) => {
      res = { error: e };
      console.log(e);
    });

  return res;
}

export async function updateData(collectionName, id, data) {
  const db = getFirestore(firebaseInit);
  const param = id;
  const docRef = doc(db, collectionName, param);
  let res;
  await updateDoc(docRef, data)
    .then(() => {
      res = { statusCode: 200, id: docRef.id };
    })
    .catch((e) => {
      res = { error: e };
      console.log(e);
    });

  return res;
}
