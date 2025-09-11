import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './items/ItemListContainer.css';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/firebaseConfig';
import ItemDetail from './ItemDetail';

function ItemDetailContainer() {
    const { itemId } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);

        const getProduct = async () => {
            try {
                const docRef = doc(db, 'products', itemId);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setProduct({ id: docSnap.id, ...docSnap.data() });
                } else {
                    setProduct(null);
                }
            } catch (error) {
                console.error('Error al obtener producto:', error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };

        if (itemId) {
            getProduct();
        }
    }, [itemId]);

    if (loading) return <p style={{ padding: '2rem' }}>Cargando producto...</p>;
    if (!product) return <p style={{ padding: '2rem' }}>Producto no encontrado.</p>;

    return <ItemDetail product={product} />;
}

export default ItemDetailContainer;
