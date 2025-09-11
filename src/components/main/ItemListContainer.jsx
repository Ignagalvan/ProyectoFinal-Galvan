import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase/firebaseConfig';
import ItemList from './ItemList';

function ItemListContainer({ greeting }) {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const productsRef = collection(db, 'products');
    const q = categoryId
      ? query(productsRef, where('category', '==', categoryId))
      : productsRef;

    getDocs(q)
      .then((res) => {
        const items = res.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(items);
      })
      .catch((err) => {
        console.error('Error al obtener productos:', err);
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>{greeting}</h2>
      {loading ? <p>Cargando productos...</p> : <ItemList products={products} />}
    </div>
  );
}

export default ItemListContainer;
