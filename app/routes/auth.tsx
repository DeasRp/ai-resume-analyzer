
export const meta = () => ([
    {title: 'Resumind | Auth'},
    {name: 'description', content: 'Masuk ke akun Anda'},
])

const auth = () => {
  return (
    <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center">
        <div className="gradient-border shadow-lg">
            <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
                <div className="flex flex-col gap-2 text-center">
                    <h1>Selamat Datang</h1>
                    <h2>Masuk untuk Melanjutkan Perjalanan Karier Anda</h2>
                </div>
            </section>
        </div>
    </main>
  )
}

export default auth