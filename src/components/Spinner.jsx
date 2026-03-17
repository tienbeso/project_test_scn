export default function Spinner({ size = "md", color = "blue", message = "Đang tải..." }) {
    const sizeClasses = {
        sm: "w-6 h-6",
        md: "w-10 h-10",
        lg: "w-16 h-16",
    };

    const colorClasses = {
        blue: "border-blue-500",
        gray: "border-gray-500",
        green: "border-green-500",
        red: "border-red-500",
    };

    return (
        <div className="flex flex-col items-center justify-center gap-3">
            <div
                className={`
          animate-spin rounded-full 
          border-4 border-t-transparent 
          ${sizeClasses[size] || "w-10 h-10"} 
          ${colorClasses[color] || "border-blue-500"}
        `}
                role="status"
                aria-label="loading"
            />
            {message && (
                <p className="text-sm font-medium text-gray-600">{message}</p>
            )}
        </div>
    );
}