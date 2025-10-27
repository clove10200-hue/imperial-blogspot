import { db } from '../firebaseConfig'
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
  updateDoc,
  startAfter
} from 'firebase/firestore'

let currentPage = null

export function timestampToDate (time) {
  const date = time.toDate()
  return date
}

export async function deleteArticle (a) {
  try {
    await deleteDoc(doc(db, 'Articles', a))
  } catch (error) {
    console.error('Delete error:', error.message)
  }
}

export async function createArticle ({ title, body }) {
  try {
    const data = { title, body, date: Timestamp.now() }
    const docRef = await addDoc(collection(db, 'Articles'), data)
    return { id: docRef.id, ...data }
  } catch (error) {
    console.error('Article add error:', error.message)
    return null
  }
}

export async function editArticle (id, { title, body }) {
  try {
    const data = { title, body, date: Timestamp.now() }
    await updateDoc(doc(db, 'Articles', id), data)
    return { id, ...data }
  } catch (error) {
    console.error('Article edit error:', error.message)
    return null
  }
}

export async function fetchArticles () {
  try {
    const snapshot = await getDocs(
      query(collection(db, 'Articles'), orderBy('date', 'desc'), limit(5))
    )
    currentPage = null
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Article fetch error:', error.message)
    return null
  }
}

export async function fetchNextArticles () {
  try {
    if(currentPage === null){
    const snapshot = await getDocs(
      query(collection(db, 'Articles'), orderBy('date', 'desc'), limit(5))
    )
    currentPage = snapshot
  }
    const lastVisible = currentPage.docs[currentPage.docs.length - 1]
    const nextPage = await getDocs(query(
      collection(db, 'Articles'),
      orderBy('date', 'desc'),
      startAfter(lastVisible),
      limit(5)
    ))
    currentPage = nextPage
    console.log("page:", currentPage)
    if(currentPage.docs.length === 0){
      return
    }
    return nextPage.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Article fetch error:', error.message)
    return null
  }
}