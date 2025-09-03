

const Card = ({name , total ,color, Comp}) => {
  return (
    <div className={`rounded-md space-y-4 p-5 bg-[${color}]`}>
        <h2 className='text-gray-700 font-medium text-xl'>{name}</h2>
        <div className='flex justify-between items-center'>
            <h2 className="text-2xl font-semibold tracking-wide">{total}</h2>
            <div className='rounded-full p-1.5 border-[2px] border-gray-800'>
                <Comp className="text-2xl"/>

            </div>

        </div>

    </div>
  )
}

export default Card