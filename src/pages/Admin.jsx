import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploadProgress, setUploadProgress] = useState('');
  const [available, setAvailable] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('Error fetching products:', error);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setCurrentProduct(product);
      setName(product.name || '');
      setDescription(product.description || '');
      setPrice(product.price || '');
      setCategory(product.category || '');
      setImage(product.image_url || '');
      setImageFile(null);
      setImagePreview(product.image_url || '');
      setAvailable(product.available !== false);
    } else {
      setCurrentProduct(null);
      setName('');
      setDescription('');
      setPrice('');
      setCategory('');
      setImage('');
      setImageFile(null);
      setImagePreview('');
      setAvailable(true);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentProduct(null);
    setUploadProgress('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setUploadProgress('Préparation...');

    let finalImageUrl = image;

    if (imageFile) {
      setUploadProgress("Téléchargement de l'image...");
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = fileName;

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, imageFile);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        alert("Erreur lors du téléchargement de l'image: " + uploadError.message);
        setIsSaving(false);
        setUploadProgress('');
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from('products')
        .getPublicUrl(filePath);

      finalImageUrl = publicUrlData.publicUrl;
    }

    setUploadProgress('Enregistrement du plat...');

    const payload = {
      name,
      description,
      price: parseFloat(price),
      category,
      image_url: finalImageUrl,
      available
    };

    let error;

    if (currentProduct) {
      const response = await supabase
        .from('products')
        .update(payload)
        .eq('id', currentProduct.id);

      error = response.error;
    } else {
      const response = await supabase
        .from('products')
        .insert([payload]);

      error = response.error;
    }

    if (error) {
      console.error('Supabase error:', error);
      alert(error.message);
    } else {
      fetchProducts();
      handleCloseModal();
    }

    setIsSaving(false);
    setUploadProgress('');
  };

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (!error) {
        fetchProducts();
      } else {
        alert("Erreur lors de la suppression");
      }
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#2A5C3D', margin: 0 }}>Tableau de bord</h1>
        <button
          onClick={() => handleOpenModal()}
          style={{
            background: '#2A5C3D',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          + Ajouter un plat
        </button>
      </header>

      {loading ? (
        <p>Chargement des produits...</p>
      ) : (
        <div style={{
          background: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          overflowX: 'auto'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                <th style={{ padding: '15px' }}>Image</th>
                <th style={{ padding: '15px' }}>Nom</th>
                <th style={{ padding: '15px' }}>Prix</th>
                <th style={{ padding: '15px' }}>Catégorie</th>
                <th style={{ padding: '15px' }}>Statut</th>
                <th style={{ padding: '15px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: '20px', textAlign: 'center' }}>Aucun produit trouvé.</td>
                </tr>
              ) : (
                products.map(product => (
                  <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '15px' }}>
                      <img
                        src={product.image_url || 'https://via.placeholder.com/50'}
                        alt={product.name}
                        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                      />
                    </td>
                    <td style={{ padding: '15px', fontWeight: '500' }}>{product.name}</td>
                    <td style={{ padding: '15px' }}>{product.price} €</td>
                    <td style={{ padding: '15px' }}>{product.category || '-'}</td>
                    <td style={{ padding: '15px' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        background: product.available !== false ? '#d1fae5' : '#fee2e2',
                        color: product.available !== false ? '#065f46' : '#991b1b'
                      }}>
                        {product.available !== false ? 'Disponible' : 'Indisponible'}
                      </span>
                    </td>
                    <td style={{ padding: '15px' }}>
                      <button
                        onClick={() => handleOpenModal(product)}
                        style={{ background: '#f3f4f6', border: '1px solid #ccc', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' }}
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fca5a5', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: 'white', padding: '30px', borderRadius: '8px',
            width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto'
          }}>
            <h2 style={{ marginTop: 0, color: '#2A5C3D' }}>
              {currentProduct ? 'Modifier le plat' : 'Ajouter un plat'}
            </h2>
            <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nom *</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required style={inputStyle} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} rows="3" style={inputStyle} />
              </div>

              <div style={{ display: 'flex', gap: '15px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Prix (€) *</label>
                  <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Catégorie</label>
                  <input type="text" value={category} onChange={e => setCategory(e.target.value)} placeholder="ex: Entrées" style={inputStyle} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Image du plat</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ ...inputStyle, padding: '6px' }}
                />
                {(imagePreview || image) && (
                  <div style={{ marginTop: '10px' }}>
                    <p style={{ margin: '0 0 5px', fontSize: '14px', color: '#555' }}>Aperçu :</p>
                    <img src={imagePreview || image} alt="Aperçu" style={{ height: '80px', borderRadius: '4px', objectFit: 'cover' }} />
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} />
                  <span style={{ fontWeight: 'bold' }}>Disponible à la vente</span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                <span style={{ fontSize: '14px', color: '#2A5C3D', fontWeight: 'bold' }}>{uploadProgress}</span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" onClick={handleCloseModal} style={{ padding: '10px 15px', background: '#f5f5f5', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}>
                    Annuler
                  </button>
                  <button type="submit" disabled={isSaving} style={{ padding: '10px 15px', background: '#2A5C3D', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    {isSaving ? 'Enregistrement...' : 'Enregistrer'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  boxSizing: 'border-box'
};

export default Admin;