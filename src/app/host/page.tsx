'use client';

import { useState, useRef } from 'react';
import { Upload, ImageIcon, CheckCircle2, AlertCircle, X, DollarSign, MapPin, Type, FileText } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function HostPage() {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (JPG, PNG, WEBP, etc.)');
      return;
    }
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB.');
      return;
    }

    setError(null);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const syntheticEvent = { target: { files: [file] } } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleFileChange(syntheticEvent);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setUploadProgress(0);

    try {
      // No auth required for dev
      const dummyUserId = '00000000-0000-0000-0000-000000000000';

      let imageUrl: string | null = null;

      // 2. Upload image to Supabase Storage (if provided)
      if (imageFile) {
        setUploadProgress(20);
        const ext = imageFile.name.split('.').pop() ?? 'jpg';
        const fileName = `${dummyUserId}-${Date.now()}.${ext}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('listing-images')
          .upload(fileName, imageFile, { cacheControl: '3600', upsert: false });

        if (uploadError) {
          throw new Error(`Image upload failed: ${uploadError.message}`);
        }

        setUploadProgress(70);

        // Get public URL
        const { data: urlData } = supabase.storage
          .from('listing-images')
          .getPublicUrl(uploadData.path);

        imageUrl = urlData.publicUrl;
        setUploadProgress(90);
      }

      // 3. Insert listing row
      const { error: insertError } = await supabase
        .from('listings')
        .insert([{
          title,
          description,
          price: parseFloat(price),
          location,
          image_url: imageUrl,
          user_id: dummyUserId,
        }]);

      if (insertError) throw insertError;

      setUploadProgress(100);
      setSuccess(true);

      // Reset form
      setTitle('');
      setDescription('');
      setPrice('');
      setLocation('');
      clearImage();

      // Navigate home after success
      setTimeout(() => window.location.href = '/', 1500);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">List your space</h1>
          <p className="text-gray-500">Fill in the details below to create your listing.</p>
        </div>

        {/* Success banner */}
        {success && (
          <div className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-4 rounded-2xl mb-6">
            <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Listing created!</p>
              <p className="text-sm text-green-600 mt-0.5">
                Your property is now live.{' '}
                <button onClick={() => router.push('/')} className="underline font-medium">
                  View on home page →
                </button>
              </p>
            </div>
          </div>
        )}

        {/* Error banner */}
        {error && (
          <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-4 rounded-2xl mb-6">
            <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">

          {/* Title */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
              <Type className="h-4 w-4 text-rose-400" /> Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g. Cozy Cottage in the Woods"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
              <FileText className="h-4 w-4 text-rose-400" /> Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what makes your space special…"
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Price + Location */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
                <DollarSign className="h-4 w-4 text-rose-400" /> Price per night (USD)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  min="1"
                  placeholder="120"
                  className="w-full pl-7 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
                <MapPin className="h-4 w-4 text-rose-400" /> Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                placeholder="e.g. Aspen, CO"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Image upload */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
              <ImageIcon className="h-4 w-4 text-rose-400" /> Photo
              <span className="font-normal text-gray-400 ml-1">(optional, max 5MB)</span>
            </label>

            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-56 object-cover"
                />
                <button
                  type="button"
                  onClick={clearImage}
                  className="absolute top-2 right-2 bg-white/90 hover:bg-white p-1.5 rounded-full shadow text-gray-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="px-4 py-2 bg-white border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
                  <ImageIcon className="h-3 w-3" />
                  {imageFile?.name}
                  <span className="ml-auto">{((imageFile?.size ?? 0) / 1024).toFixed(0)} KB</span>
                </div>
              </div>
            ) : (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-rose-300 hover:bg-rose-50/30 transition-all group"
              >
                <Upload className="h-8 w-8 text-gray-300 group-hover:text-rose-400 mx-auto mb-3 transition-colors" />
                <p className="text-sm font-medium text-gray-600 group-hover:text-gray-800">
                  Drop your photo here, or <span className="text-rose-500">browse</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP up to 5MB</p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* Upload progress */}
          {loading && uploadProgress > 0 && (
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>{uploadProgress < 90 ? 'Uploading image…' : uploadProgress < 100 ? 'Saving listing…' : 'Done!'}</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div
                  className="bg-rose-500 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-rose-300 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
          >
            {loading ? 'Publishing…' : 'Publish listing'}
          </button>
        </form>
      </div>
    </div>
  );
}