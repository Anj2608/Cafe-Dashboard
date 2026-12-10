export default function MenuItem({name, price, description}){
    return(
        <>
        <div className="border border-[#6d4a32] rounded-xl p-7 text-left hover:-translate-y-1 transition">

      <div className="flex justify-between items-center">

        <h3 className="text-xl font-semibold">
          {name}
        </h3>

        <span className="text-[#c8945b] font-bold">
          {price}
        </span>

      </div>

      <p className="text-gray-400 mt-3">
        {description}
      </p>

    </div>
        </>
    )
}