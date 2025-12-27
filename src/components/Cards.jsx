import React from 'react'

const Cards = (props) => {

    return (
        <div className='flex bg-white p-4 rounded-lg shadow-lg w-96 h-fit relative'>
            <button 
            className='bg-red-500 rounded-full px-4 py-3 font-bold cursor-pointer absolute top-6 right-3 active:scale-90'
            onClick={() => props.handleDelete(props.idx)}
            >
                <i className="ri-delete-bin-2-line"></i>
            </button>
            <div className='bg-sky-500 rounded-full w-16 h-16 mr-2 flex items-center justify-center text-4xl font-bold'>
                {props.contacts.UserName.charAt(0).toUpperCase()}
            </div>
            <div className='mx-6'>
                <h2 className='text-2xl font-bold text-sky-500'>{props.contacts.UserName}</h2>
                <p className='text-gray-700 text-xs'>+91 {props.contacts.number}</p>
                <p className='text-gray-700 text-xs'>{props.contacts.email}</p>
            </div>

        </div>
    )
}

export default Cards