
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import ModelView from './ModelView'
import { useState, useRef, useEffect } from 'react'
import { yellowImg } from "../utils"
import * as THREE from 'three'
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { models, sizes } from "../constants";
import { animateWithGsapTimeline } from "../utils/animations";



const Model = () => {

    const [size, setSize] = useState('small');
    const [model, setModel] = useState({
        title: 'iPhone 15 Pro in Natural Titanium',
        color: ['#8F8A81', '#FFE7B9', '#6F6C64'],
        img: yellowImg,
    })

    // camera control for model view
    const cameraControlSmall = useRef();
    const cameraControlLarge = useRef();

    //model
    const small = useRef(new THREE.Group())
    const large = useRef(new THREE.Group())

    //rotation
    const [smallRotation, setSmallRotation] = useState(0);
    const [largeRotation, setLargeRotation] = useState(0);

     const tl = gsap.timeline();

  useEffect(() => {
    if(size === 'large') {
      animateWithGsapTimeline(tl, small, smallRotation, '#view1', '#view2', {
        transform: 'translateX(-100%)',
        duration: 2
      })
    }

    if(size ==='small') {
      animateWithGsapTimeline(tl, large, largeRotation, '#view2', '#view1', {
        transform: 'translateX(0)',
        duration: 2
      })
    }
  }, [size])



    useGSAP(() => {
        gsap.to('#heading', {
            opacity: 1,
            y: 0,
            duration: 1.3,
            scrollTrigger: {
                trigger: '#heading',
                bottom: 'top 20%',
                // end: 'bottom 20%',
            }


        })
    }, [])

    return (
        <section className='sm:py-32 py-20 sm:px-10 px-5 bg-black'>
            <div className='mx-auto relative max-w-[1120px]'>

                <h1 id='heading' className='text-gray lg:text-6xl md:text-5xl text-3xl lg:mb-0 mb-5 font-medium opacity-0 translate-y-20'>
                    Take a closer look
                </h1>


                <div className='flex flex-col items-center mt-5'>
                    <div className='overflow-hidden relative w-full h-[75vh] md:h-[90vh] '>
                        <ModelView
                            item={model}
                            gorupRef={small}
                            gsapType="view1"
                            controlRef={cameraControlSmall}
                            SetRotationState={setSmallRotation}
                            index={1}
                            size={size} />
                        <ModelView
                            item={model}
                            gorupRef={large}
                            gsapType="view2"
                            controlRef={cameraControlLarge}
                            SetRotationState={setLargeRotation}
                            index={2}
                            size={size} />
                        <Canvas
                            className="w-full h-full"
                            style={{
                                position: 'fixed',
                                top: 0,
                                bottom: 0,
                                left: 0,
                                right: 0,
                                overflow: 'hidden'
                            }}
                            eventSource={document.getElementById('root')}
                        >
                            <View.Port />
                        </Canvas>
                    </div>

                    <div className="mx-auto w-full">
                        <p className="text-sm font-light text-center mb-5">{model.title}</p>

                        <div className="flex items-center justify-center gap-6">
                            <ul className="flex items-center justify-center px-4 py-4 rounded-full bg-gray-300 backdrop-blur">
                                {models.map((item, i) => (
                                    <li key={i} className="w-6 h-6 rounded-full mx-2 cursor-pointer" style={{ backgroundColor: item.color[0] }} onClick={() => setModel(item)} />
                                ))}
                            </ul>

                            <div className="flex items-center justify-center p-1 rounded-full bg-gray-300  backdrop-blur gap-1">
                                {sizes.map(({ label, value }) => (
                                    <span
                                        key={label}
                                        className="w-10 h-10 text-sm flex justify-center items-center rounded-full cursor-pointer transition-all  hover:scale-105"
                                        style={{
                                            backgroundColor: size === value ? 'white' : 'transparent',
                                            color: size === value ? 'black' : 'white'
                                        }}
                                        onClick={() => setSize(value)}
                                    >
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default Model