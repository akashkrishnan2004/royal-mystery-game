import { Crown, Heart } from "lucide-react";

export default  function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-zinc-950/50">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Branding */}
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-600/10 p-2.5">
              <Crown
                size={22}
                className="text-purple-400"
              />
            </div>

            <div>
              <h2 className="font-bold tracking-wide">
                Royal Mystery
              </h2>

              <p className="text-xs text-zinc-500">
                The Kingdom's Secret
              </p>
            </div>
          </div>

          {/* Tagline */}
          <p className="max-w-sm text-center text-sm text-zinc-500 sm:text-right">
            Trust no one. Protect your identity.
            <br />
            The kingdom is full of secrets.
          </p>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-white/5" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-zinc-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Royal Mystery.
            All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            Made by 
            <span className=" fill-pink-500 text-pink-500 md:text-xs ">
              <a
                href="https://akashkrishnan-portfolio.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Akash Krishnan
              </a>
            </span>
            with
            <Heart
              size={13}
              className="fill-pink-500 text-pink-500"
            />
            for game nights
          </p>
        </div>
      </div>
    </footer>
  );
}
