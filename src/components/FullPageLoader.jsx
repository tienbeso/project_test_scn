import Spinner from '@/components/Spinner';

// Trong component
{isLoading && <Spinner size="lg" color="blue" message="Đang tải sản phẩm..." />}
export default function FullPageLoader() {
    return (

        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
            <Spinner size="lg" color="blue" message="Đang khởi tạo ứng dụng..." />
        </div>
    );
}