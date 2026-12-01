import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

/**
 * Minimal shell cloned before Codalio overlays generated routes from metadata.
 * Prototype replaces this file with assembled App.tsx.
 */
export default function App() {
	return (
		<BrowserRouter basename={import.meta.env.BASE_URL}>
			<Routes>
				<Route
					path="/"
					element={
						<div className="p-6 text-gray-600">
							UI prototype base — awaiting generated routes.
						</div>
					}
				/>
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</BrowserRouter>
	);
}
