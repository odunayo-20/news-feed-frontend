"use client"

import { fetchUserProfile } from '@/app/actions/users';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link'
import React from 'react'

const Footer = () => {

      const { data: user } = useQuery({
            queryKey: ['user-profile'],
            queryFn: fetchUserProfile,
            retry: false,
          });


  return (
    <>
    
      {/* Footer */}
          <footer className="bg-presidential-950 border-t-2 border-gold-500 mt-20 text-slate-400 font-mono text-xs">
            <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-3">
                <span className="text-xl font-serif font-bold tracking-tight text-white block">
                  king<span className="text-gold-400 font-normal">news</span>
                </span>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  Authoritative global intelligence analysis network. Providing real-time updates across political, technological, and corporate environments.
                </p>
              </div>
    
              <div>
                <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
                  System Map
                </h4>
                <ul className="space-y-2 text-[11px]">
                  <li>
                    <Link href="/" className="hover:text-gold-400 transition-colors">
                      / Frontpage_Index
                    </Link>
                  </li>
                  <li>
                    {user ? (
                      <Link href="/feed" className="hover:text-gold-400 transition-colors">
                        / Intelligence_Feed
                      </Link>
                    ) : (
                      <Link href="/login" className="hover:text-gold-400 transition-colors">
                        / Terminal_Login
                      </Link>
                    )}
                  </li>
                </ul>
              </div>
    
              <div>
                <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
                  Corporate Intel
                </h4>
                <ul className="space-y-2 text-[11px]">
                  <li>
                    <a href="#" className="hover:text-gold-400 transition-colors">
                      / Syndication_API
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-gold-400 transition-colors">
                      / Support_Terminal
                    </a>
                  </li>
                </ul>
              </div>
    
              <div className="space-y-4">
                <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
                  Premium Node
                </h4>
                <div className="p-3 bg-presidential-900 border border-slate-800 rounded-sm">
                  <p className="text-[10px] text-slate-400 font-sans mb-2">
                    Access restricted structural reporting channels via premium subscription clearance.
                  </p>
                  {user ? (
                    <Link href="/preferences" className="w-full block text-center bg-gold-500 hover:bg-gold-400 text-presidential-950 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors">
                      Configure Preferences
                    </Link>
                  ) : (
                    <Link href="/register" className="w-full block text-center bg-gold-500 hover:bg-gold-400 text-presidential-950 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors">
                      Request Clearance
                    </Link>
                  )}
                </div>
              </div>
            </div>
    
            <div className="border-t border-slate-900 bg-presidential-950 py-4 text-center text-[10px] text-slate-600">
              &copy; 2026 KINGNEWS MEDIA NETWORK. ALL SENSITIVE MATRICES RESERVED. SECURE CONNECTION GUARANTEED.
            </div>
          </footer>
          
          </>
  )
}

export default Footer