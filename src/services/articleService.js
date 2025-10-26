// This service completely hides the data store from the rest of the app.
// No other part of the app knows how the data is stored. If anyone wants
// to read or write data, they have to go through this service.

// For this starter code, we use mock data, that is, data in memory that
// is pretty arbitrary. The service functions to create and fetch articles
// will just work on this fake data in memory.

// This intent is for you to fork this starter code and then replace the
// bodies of the service functions with code that fetches from a *real*
// database like Firebase Firestore.

import {db} from "../firebaseConfig"
import {
  collection,
  query,
  getDocs,
  addDoc,
  orderBy,
  limit,
  Timestamp,
  doc,
  deleteDoc,
  updateDoc
} from "firebase/firestore"

export function timestampToDate(time){
  const date = time.toDate()
  return date
}

export async function deleteArticle(a){
  await deleteDoc(doc(db, "Articles", a))
}

export async function createArticle({ title, body }) {
  const data = {title, body, date: Timestamp.now()}
  const docRef = await addDoc(collection(db, "Articles"), data)
  return {id: docRef.id, ...data}
}

export async function editArticle(id, { title, body }) {
  const data = {title, body, date: Timestamp.now()}
  await updateDoc(doc(db, "Articles", id), data)
  return {id, ...data}
}

export async function fetchArticles() {
  const snapshot = await getDocs(
    query(collection(db, "Articles"), orderBy("date", "desc"), limit(5))
  )
  return snapshot.docs.map((doc) => (
    { id: doc.id,
       ...doc.data(),
      }
    ))
}

export async function fetchNextArticles(currentPage){
  const lastVisible = currentPage.docs[currentPage.docs.length-1]
  const nextPage = query(collection(db, "Articles"), orderBy("date", "desc"), startAfter(lastVisible), limit(5))
  return nextPage.docs.map((doc) => (
    { id: doc.id,
       ...doc.data(),
      }
    ))
}