import Item from './Item';
import './items/ItemList.css';

function ItemList({ products }) {
    return (
        <div className="item-list">
            {products.map((product) => (
                <Item key={product.id} product={product} />
            ))}
        </div>
    );
}

export default ItemList;
