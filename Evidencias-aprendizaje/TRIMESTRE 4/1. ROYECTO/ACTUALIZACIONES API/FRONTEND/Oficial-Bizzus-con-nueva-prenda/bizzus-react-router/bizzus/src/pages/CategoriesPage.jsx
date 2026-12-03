import { useNavigate } from 'react-router-dom';
import { getCategories } from '../utils/categories';
import { getAllProducts } from '../utils/inventory';

const DEFAULT_IMAGE = '/images/categoria-default.svg';

export default function CategoriesPage() {
  const navigate = useNavigate();
  const categories = getCategories();
  const products = getAllProducts();
  const imageFor = cat => products.find(p => p.cat === cat)?.img || DEFAULT_IMAGE;

  return (
    <section id="categorias" style={{ minHeight: '80vh' }}>
      <div className="ctr">
        <div className="shead rv">
          <span className="stag">Explora</span>
          <h2 className="stitle">Nuestras Categorías</h2>
          <div className="srule"></div>
        </div>
        <div className="cats">
          {categories.map((cat, i) => (
            <div key={cat} className="cc rv" style={{ transitionDelay: `${i * 0.07}s` }} onClick={() => navigate(`/categorias/${encodeURIComponent(cat)}`)}>
              <img src={imageFor(cat)} alt={cat} loading="lazy" />
              <div className="cc-gr"></div>
              <div className="cc-info"><div className="cc-name">{cat[0].toUpperCase() + cat.slice(1)}</div></div>
              <div className="cc-pill"><i className="fas fa-arrow-right"></i></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
