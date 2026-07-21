import Image from "next/image";

function Heroes() {
  return (
    <div className="flex flex-col items-center justify-center max-w-5xl">
        <div className="flex items-center">

            <div className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px]">
                <Image  src="/herolight.png" 
                fill
                className="object-contain"
                alt="Hero Image"
                />
                <Image 
                  src="/herodark.png" 
                  fill
                  className="object-contain hidden dark:block"
                  alt="Hero Image"
                />
            </div>
                <div className="relative w-[400px] h-[400px] hidden md:block">
                    <Image src="/readinglight.png"
                    fill 
                    className="object-contain dark:hidden"
                    alt="Reading" />
                    <Image 
                  src="/readingdark.png"
                  fill 
                  className="object-contain hidden dark:block"
                  alt="Reading" 
                />
                </div>
        </div>
    </div>
  )
}

export default Heroes