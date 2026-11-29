'use client';
import {useEffect,useRef} from 'react';
import Image from 'next/image';
import {Icon} from '@/components/collection/Icons';
import {cardPreviewPath} from '@/lib/card-images';
interface Props {isOpen:boolean;onClose:()=>void;images:{src:string;alt:string}[];currentIndex:number;onNavigate:(index:number)=>void}
export function Lightbox({isOpen,onClose,images,currentIndex,onNavigate}:Props) {
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const node=dialog.current;
    if(!isOpen||!node)return;
    const previous=document.body.style.overflow;
    const previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
    document.body.style.overflow='hidden';
    node.showModal();
    return ()=>{node.close();document.body.style.overflow=previous;previousFocus?.focus({preventScroll:true});};
  },[isOpen]);
  useEffect(()=>{
    if(!isOpen)return;
    function keys(e:KeyboardEvent){
      if(e.key==='ArrowLeft'&&currentIndex>0){e.preventDefault();onNavigate(currentIndex-1);}
      if(e.key==='ArrowRight'&&currentIndex<images.length-1){e.preventDefault();onNavigate(currentIndex+1);}
    }
    document.addEventListener('keydown',keys);
    return ()=>document.removeEventListener('keydown',keys);
  },[isOpen,currentIndex,images.length,onNavigate]);
  if(!isOpen||!images[currentIndex])return null;
  return <dialog ref={dialog} className="lightbox" aria-label="Card image viewer" onCancel={e=>{e.preventDefault();e.stopPropagation();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <button autoFocus className="lightbox-close" onClick={onClose} aria-label="Close lightbox"><Icon name="close" width="25" height="25"/></button>
    <p className="lightbox-title">{images[currentIndex].alt}</p>
    <div className="lightbox-image"><Image unoptimized src={cardPreviewPath(images[currentIndex].src,'detail')} alt={images[currentIndex].alt} fill sizes="90vw" className="object-contain" /></div>
    <div className="lightbox-navigation"><button disabled={currentIndex===0} onClick={()=>onNavigate(currentIndex-1)} aria-label="Previous image"><Icon name="back"/></button><span>{currentIndex+1} / {images.length}</span><button disabled={currentIndex===images.length-1} onClick={()=>onNavigate(currentIndex+1)} aria-label="Next image"><Icon name="chevron"/></button></div>
  </dialog>;
}
