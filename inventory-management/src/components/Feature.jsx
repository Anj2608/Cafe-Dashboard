export default function Feature({icon, title, description}){
    return(
        <>
        <div className="text-center">

      <div className="w-20 h-20 mx-auto rounded-full bg-[#eee1d0] flex items-center justify-center text-3xl">
        {icon}
      </div>

      <h3 className="text-xl font-semibold mt-5">
        {title}
      </h3>

      <p className="text-gray-600 mt-3 leading-7">
        {description}
      </p>

    </div>
        </>
    )
}