import React, { useEffect, useMemo, useState } from 'react';
import Item from '../components/Item';
import { useAppContext } from '../context/AppContext';
import SearchInput from '../components/SearchInput';

const Menu = () => {
    const { products = [], searchQuery } = useAppContext(); // default to empty array
    const [category, setCategory] = useState([]);
    const [type, setType] = useState([]);
    const [selected, setSelected] = useState("relevant");
    const [currentPage, setCurrentPage] = useState(1);
    const [availableTypes, setAvailableTypes] = useState([]);
    const itemsPerPage = 8;

    const allCategories = ["Curry", "Pizza", "Rice", "Deserts", "Drinks", "Fruits"];

    // Toggle filters
    const toggleFilter = (value, setState) => {
        setState(prev => prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]);
        setCurrentPage(1); // reset page when filter changes
    };

    // Update available types based on selected categories
    useEffect(() => {
        const selectedCat = category.length > 0 ? category : allCategories;
        const filteredProds = products.filter(p => p && selectedCat.includes(p.category));
        const typeSet = new Set(filteredProds.map(p => p.type));
        setAvailableTypes([...typeSet].sort());
        setType(prev => prev.filter(t => typeSet.has(t)));
    }, [category, products]);

    // Filter + sort products safely
    const filteredProducts = useMemo(() => {
        if (!products || !Array.isArray(products)) return [];

        return products
            .filter(p => p && typeof p === "object")
            .filter(p => category.length === 0 || category.includes(p.category))
            .filter(p => type.length === 0 || type.includes(p.type))
            .filter(p => {
                if (!searchQuery || searchQuery.trim() === "") return true;

                const query = searchQuery.toLowerCase().trim();
                const name = p.name?.toLowerCase().trim() || "";
                const category = p.category?.toLowerCase().trim() || "";
                const type = p.type?.toLowerCase().trim() || "";

                return name.includes(query) || category.includes(query) || type.includes(query);
            })
            .sort((a, b) => {
                if (selected === "Low") return a.price - b.price;
                if (selected === "High") return b.price - a.price;
                return 0; // Relevant = original order
            });
    }, [products, category, type, searchQuery, selected]);

    // Pagination
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className='max-padd-container !px-0 mt-18'>
            <div className='flex flex-col sm:flex-row gap-6'>

                {/* Left filters */}
                <div className='min-w-72 bg-white p-4 pl-6 lg:pl-12 rounded-r-xl my-4'>
                    <SearchInput />

                    <div className='px-4 py-3 mt-2 bg-primary rounded-xl'> 
                        <h5 className='mb-4'> Sort By Price</h5>
                        <select  
                          onChange={(e) => { setSelected(e.target.value); setCurrentPage(1); }}
                          value={selected}
                          className='border border-slate-900/10 outline-none bg-white text-gray-30 text-sm font-medium h-8 w-full px-2 rounded-md'
                        >
                            <option value="relevant">Relevant</option>
                            <option value="Low">Low</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <div className='pl-5 py-3 mt-4 bg-primary rounded-xl'>
                        <h5 className='mb-4'>Categories</h5>
                        <div className='flex flex-col gap-2 text-sm font-light'>
                            {allCategories.map(cat => (
                                <label key={cat} className='flex gap-2 text-sm font-medium text-gray-30'>
                                    <input  
                                      onChange={() => toggleFilter(cat, setCategory)}
                                      type="checkbox" 
                                      value={cat} 
                                      checked={category.includes(cat)} 
                                      className='w-3'
                                    />
                                    {cat}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className='pl-5 py-3 mt-4 bg-primary rounded-xl'>
                        <h5 className='mb-4'>Types</h5>
                        <div>
                            {availableTypes.map(typ => (
                                <label key={typ} className="flex gap-2 text-sm font-medium text-gray-30">
                                    <input 
                                      onChange={() => toggleFilter(typ, setType)}
                                      type="checkbox"
                                      value={typ}
                                      checked={type.includes(typ)}
                                      className='w-3'
                                    />
                                    {typ}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right products */}
                <div className='max-sm:px-10 sm:pr-10 bg-white px-4 rounded-l-xl my-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6'>
                        {paginatedProducts.length > 0 ? (
                            paginatedProducts.map(product => (
                                <Item key={product._id} product={product} />
                            ))
                        ) : (
                            <p className="capitalize">No products found for selected filters.</p>
                        )}
                    </div>

                    {/* Pagination */}
                    <div className='flexCenter flex flex-wrap mt-14 mb-10 gap-4'>
                        <button 
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage(prev => prev - 1)}
                          className={`btn-light !py-1 !px-3 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          Previous
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => (
                          <button
                            key={index + 1}
                            onClick={() => setCurrentPage(index + 1)}
                            className={`btn-light !py-1 !px-3 ${currentPage === index + 1 ? "bg-solidTwo text-primary" : ""}`}
                          >
                            {index + 1}
                          </button>
                        ))}

                        <button 
                          disabled={currentPage === totalPages || totalPages === 0}
                          onClick={() => setCurrentPage(prev => prev + 1)}
                          className={`btn-light !py-1 !px-3 ${currentPage === totalPages || totalPages === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          Next
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Menu;
