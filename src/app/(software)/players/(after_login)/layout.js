import RootPlayersLayout from "../components/RootPlayesLayout";

export default function RootLayout({ children }) {
    return (
        <RootPlayersLayout>
            <main>
                {children}
            </main>
        </RootPlayersLayout>
    )
}