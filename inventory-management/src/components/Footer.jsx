export default function Footer(){
    return(
        <>
         <footer
        id="contact"
        className="bg-[#180d08] text-white py-10 px-6"
      >

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">

          <div>
            <h2 className="font-serif text-2xl font-bold">
              BREW HAVEN
            </h2>

            <p className="text-gray-400 mt-2">
              Coffee, food & good vibes.
            </p>
          </div>

          <div className="text-gray-400">
            <p>📍 Jamshedpur, Jharkhand</p>
            <p className="mt-2">📞 +91 98765 43210</p>
          </div>

        </div>

      </footer>
        </>
    )
}