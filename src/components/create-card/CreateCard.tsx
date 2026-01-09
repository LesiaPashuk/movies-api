import React, { useCallback, useEffect, useState } from "react";
import '../create-card/createCard.css';
import { z } from "zod";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { PropsType } from "../card/Card";
import { zodResolver } from '@hookform/resolvers/zod';
import { RootStateType } from "@/store/store";
import { createSelector, original } from "@reduxjs/toolkit";
import { addCardAC } from "../../state/reducer-for-card";
import { Link } from "react-router-dom";
const formSchema=z
.object({
    productName:z
    .string()
    .min(2, {message:"Название слишком короткое"})
    .max(30, "Имя слишкои длинное"),
    content:z
    .string()
    .min(2, {message:"Описание слишком короткое"})
    .max(500, {message:"Описание слишком длинное"}),
    photo:z
    .custom<FileList>()
    .refine((files)=>files?.length>0,{message:"Изображение обязательно"})
    .refine((files)=>files?.[0].size<=5_000_000, {message:"Размер файла должен быть не более 5MB"})
    .refine((files)=>{
        return ['image/jpeg', 'image/png', 'image/webp'].includes(files?.[0]?.type)
    }, {message:"Поддерживаются только .jpg, .png и .webp форматы"}), 
    release_date:z
    .string()
    .refine((date)=>date?.length>0, {message:"Дата релиза обязательна"}), 
    vote_average:z
    .number()
    .refine((date)=>date<10&&date>0, {message:"Оценка обязательна"}),
    original_language:z
    .string()
    .refine(date=>date?.length>0, {message:"Заполните поле"}),
    original_title:z
    .string()
    .refine(date=>date?.length>0, {message:"Заполните поле"})


});
type formSchema=z.infer<typeof formSchema>

export const CreateCard = React.memo(function (props: PropsType) {

    const dispatchCard =useDispatch();
   const [preview, setPreview]=useState<string>("")
    const {
        handleSubmit, 
        reset, 
        setFocus, 
        register, 
        control,
        formState:{ isDirty, isSubmitting, errors}, 
    }=useForm<formSchema>({resolver:zodResolver(formSchema)})
    const onSubmit :SubmitHandler<formSchema>=(data)=>{
        addCard(data.productName, data.content, preview, data.release_date, data.vote_average, data.original_language, data.original_title, false)
        reset()
    } 
    const addCard=useCallback((title:string, content:string, imgPath:string,release_date:string,vote_average:number,original_language:string,original_title:string,favoriteStatus:boolean)=>{
              const action = addCardAC(title, content, imgPath, release_date, vote_average, original_language, original_title, favoriteStatus)
              dispatchCard(action)
        },[dispatchCard])
      
    const photo = useWatch({
        control, 
        name:'photo'
    });
    useEffect(()=>{
        setFocus("productName")
    },[setFocus])
    useEffect(()=>{
        if(photo?.[0]){
            const reader= new FileReader();
            reader.onload=()=>{
                setPreview(reader.result as string);
            }
            reader.readAsDataURL(photo[0])
        }
        else{
            setPreview("")
        }
    }, [photo])
    return (
        <section className="create-card-section">
            <Link to='/'>
                <button type="button" className="back-btn">
                    ← Вернуться назад
                </button>
            </Link>

            <div className="form-container">
                <div className="form-glass-card">
                    <h1 className="form-title">Добавить новый фильм</h1>
                    
                    <form className="modern-form" onSubmit={handleSubmit(onSubmit)}>
                        {/* Main Info Row */}
                        <div className="form-grid">
                            <div className="form-group full-width">
                                <label className="label">Название фильма</label>
                                <input {...register('productName')} className="input-field" placeholder="Например: Начало" />
                                {errors.productName && <span className="error-msg">{errors.productName.message}</span>}
                            </div>

                            <div className="form-group">
                                <label className="label">Оригинальное название</label>
                                <input {...register('original_title')} className="input-field" placeholder="Inception" />
                            </div>

                            <div className="form-group">
                                <label className="label">Язык (Ориг.)</label>
                                <input {...register('original_language')} className="input-field" placeholder="en" />
                            </div>

                            <div className="form-group">
                                <label className="label">Дата релиза</label>
                                <input type="date" {...register('release_date')} className="input-field" />
                            </div>

                            <div className="form-group">
                                <label className="label">Рейтинг (0-10)</label>
                                <input type="number" step="0.1" {...register("vote_average", { valueAsNumber: true })} className="input-field" />
                            </div>
                        </div>

                        <div className="form-group full-width">
                            <label className="label">Описание сюжета</label>
                            <textarea {...register('content')} className="input-field textarea" placeholder="Краткое описание фильма..." />
                        </div>

                        {/* File Upload Section */}
                        <div className="upload-section">
                            <label className="label">Постер фильма</label>
                            <div className="upload-wrapper">
                                <div className="preview-box">
                                    {preview ? (
                                        <img src={preview} alt="Превью" className="preview-img" />
                                    ) : (
                                        <div className="placeholder-icon">📸</div>
                                    )}
                                </div>
                                <div className="upload-controls">
                                    <label htmlFor="photo" className="custom-file-upload">
                                        Выбрать файл
                                    </label>
                                    <input type="file" {...register('photo')} id="photo" className="hidden-input" accept="image/*" />
                                    <p className="file-name">{photo?.[0]?.name || "PNG, JPG или WEBP (Max 5MB)"}</p>
                                    {errors.photo && <span className="error-msg">{errors.photo.message}</span>}
                                </div>
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="submit-btn" disabled={!isDirty || isSubmitting}>
                                {isSubmitting ? "Создание..." : "Создать карточку"}
                            </button>
                            <button type="button" className="reset-btn" onClick={() => reset()}>
                                Очистить
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
});