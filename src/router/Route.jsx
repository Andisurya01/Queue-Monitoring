import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePages from '../pages/homePages'
import Category from '../pages/category'
export default function Root() {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePages />} />
                <Route path="/:id" element={<Category />} />

            </Routes>
        </BrowserRouter>
    )
}