import { BoxSelect } from 'lucide-react'
import React, { useState } from 'react'
import Button from '../../components/UI/Button'


export default function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [sortOrder, setSortOrder] = useState('')
  const [selectMode, setSelectMode] = useState(false)
  const [selectedIds, setSelectedIds] = useState([])

  // Сортировка
  const sortedFavorites = [...favorites].sort((a, b) => {
    if (sortOrder === 'asc') return a.name.localeCompare(b.name)
    if (sortOrder === 'desc') return b.name.localeCompare(a.name)
    return 0
  })

  // Удаление одного
  const handleRemove = (id) => {
    setFavorites(favorites.filter(fav => fav.id !== id))
    setSelectedIds(selectedIds.filter(selId => selId !== id))
  }

  // Переключение режима выбора
  const handleSelectMode = () => {
    setSelectMode(!selectMode)
    setSelectedIds([])
  }

  // Выбор элемента
  const handleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selId => selId !== id))
    } else {
      setSelectedIds([...selectedIds, id])
    }
  }

  // Выбрать все
  const handleSelectAll = () => {
    if (selectedIds.length === sortedFavorites.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(sortedFavorites.map(fav => fav.id))
    }
  }

  // Удалить выбранные
  const handleRemoveSelected = () => {
    setFavorites(favorites.filter(fav => !selectedIds.includes(fav.id)))
    setSelectedIds([])
  }

  return (
    <div className='w-full max-w-[1200px] mx-auto px-4 md:px-8 lg:px-12 min-h-screen flex flex-col'>
      <div className='flex justify-between mt-12 mb-10'>
        <div className='flex flex-col w-full'>
          <div className='flex justify-between'>
            <div className='flex gap-5'>
              <img src="/Icons/Favorite.png" alt="" />
              <h1 className='text-3xl md:text-5xl font-bold' style={{ fontFamily: '"Playfair Display", serif' }}>Favorites</h1>
            </div>
            <div>
              <select
                name="favorites"
                id="favorites"
                className='mt-2 p-2 border border-gray-300 rounded'
                value={sortOrder}
                onChange={e => setSortOrder(e.target.value)}
              >
                <option value="">Sort</option>
                <option value="asc">A-Z</option>
                <option value="desc">Z-A</option>
              </select>
            </div>
          </div>
          <div className='border-b border-[#E8E8E8] mt-10'></div>
          <div className='flex gap-10 mt-10 items-center'>
            <div><p>({favorites.length} Recipes)</p></div>
            <div className='flex gap-2 cursor-pointer' onClick={handleSelectMode}>
                <img className='w-4' src="/Icons/Edit.svg" alt="" /> {selectMode ? 'Cancel' : 'Select'}
            </div>
            <div className='flex gap-2'>
                <input
                  type="checkbox"
                  checked={selectedIds.length === sortedFavorites.length && sortedFavorites.length > 0}
                  onChange={handleSelectAll}
                  disabled={!selectMode}
                />All
            </div>
            <div className='flex gap-2'>
                <Button className = 'flex gap-2 items-center'
                  variant=''
                  onClick={selectMode ? handleRemoveSelected : undefined}
                  disabled={!selectMode || selectedIds.length === 0}
                >
                    <img src="/Icons/Trash.svg" alt="" />
                    Delete
                </Button>
            </div>
          </div>
          <div className='flex items-center mt-6 justify-center'>
            {sortedFavorites.length === 0 ? (
              <p className='text-gray-500 '>No favorites found.</p>
            ) : (
              <ul className='w-full'>
                {sortedFavorites.map(favorite => (
                  <li key={favorite.id} className='flex justify-between items-center py-2 border-b'>
                    <span className='font-medium flex items-center gap-2'>
                      {selectMode && (
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(favorite.id)}
                          onChange={() => handleSelect(favorite.id)}
                        />
                      )}
                      {favorite.name}
                    </span>
                    {!selectMode && (
                      <button
                        className='ml-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition'
                        onClick={() => handleRemove(favorite.id)}
                      >
                        Remove
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
 