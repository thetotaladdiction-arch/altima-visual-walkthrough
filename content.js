// Written by compose.cjs from the master text. Edit the master, not this file.
const GUIDE={
 "version": 67,
 "car": "Altima SR · 2025 AWD 2.5 L",
 "jobs": [
  {
   "id": "prep",
   "n": 2,
   "name": "Get ready",
   "sub": "Space, tools, battery off",
   "time": "Start with 1 and 2 now. Do 3 when the kit arrives and 4 on installation day.",
   "steps": [
    {
     "id": "p1",
     "title": "Check your car",
     "sub": "Radio, sound, recalls",
     "lessons": [
      "look",
      "baseline",
      "records"
     ]
    },
    {
     "id": "p2",
     "title": "Set up your space",
     "sub": "Room, paper screen, tools",
     "lessons": [
      "plan",
      "size",
      "tools"
     ]
    },
    {
     "id": "p3",
     "title": "Check the parts",
     "sub": "Box contents, harness, fit",
     "lessons": [
      "layout",
      "computer",
      "kit"
     ]
    },
    {
     "id": "p4",
     "title": "Battery off",
     "sub": "Two 3-minute waits",
     "lessons": [
      "park",
      "minus",
      "off"
     ]
    }
   ],
   "ticks": [
    "The PDF of this guide is saved on my phone",
    "My window sticker or equipment list is at hand",
    "Step 3 waits until the screen kit is here",
    "Step 4 waits until I have a free day and another ride"
   ],
   "finish": {
    "title": "Ready.",
    "lead": "Before you open the dash:",
    "ticks": [
     "Both waits of 3 minutes are done",
     "The minus clamp is covered and tied back",
     "Tools and towels are beside the car",
     "My phone is charged"
    ],
    "end": "All four? Start on the screen.",
    "next": [
     [
      "Fit the screen",
      "#screen"
     ],
     [
      "Something’s wrong",
      "#fault"
     ]
    ]
   }
  },
  {
   "id": "screen",
   "n": 3,
   "name": "Fit the screen",
   "sub": "Start here. Plan a full day",
   "time": "A shop quoted 4 to 6 hours.",
   "ticks": [
    "I checked the harness and verified the camera power requirements",
    "I know how the receiver mounts and where all four bolts go",
    "All parts and tools are here",
    "The battery clamp is off and covered"
   ],
   "steps": [
    {
     "id": "s1",
     "title": "Take the old radio out",
     "sub": "Cover, 4 bolts, plugs",
     "lessons": [
      "cover",
      "screws",
      "plugs"
     ]
    },
    {
     "id": "s2",
     "title": "Fit the screen to its frame",
     "sub": "Frame, radio box, trial fit",
     "lessons": [
      "mount",
      "trial"
     ]
    },
    {
     "id": "s3",
     "title": "Plug it in",
     "sub": "Harness, antennas, USB",
     "lessons": [
      "main",
      "antenna",
      "usb"
     ]
    },
    {
     "id": "s4",
     "title": "First test",
     "sub": "Battery on, sound, Reverse",
     "lessons": [
      "reconnect",
      "function"
     ]
    },
    {
     "id": "s5",
     "title": "Close the dash",
     "sub": "Then Reverse once more",
     "lessons": [
      "refit"
     ]
    }
   ],
   "finish": {
    "title": "Screen done.",
    "lead": "Before you drive:",
    "ticks": [
     "No warning lights",
     "In R the backup camera shows by itself",
     "Sound, wheel buttons, windows and locks work",
     "Nothing loose, no tools or wheel chocks left"
    ],
    "end": "All four? You can drive.",
    "next": [
     [
      "Add the cameras later",
      "#cameras"
     ],
     [
      "Something’s wrong",
      "#fault"
     ]
    ]
   }
  },
  {
   "id": "cameras",
   "n": 4,
   "name": "Add the cameras",
   "sub": "After the screen passes its tests",
   "time": "A shop quoted 2 to 3 days. Keep them free.",
   "note": "Test the kit first. Drill nothing. Keep trim in place until you confirm the mounts, routes and 2025 Altima procedures. Never drive without a working rear view.",
   "ticks": [
    "The new screen passed every test",
    "I have Joying’s guide for my kit",
    "I have approved mounts and cable routes before fitting anything",
    "I have two or three free days and a dry, warm place"
   ],
   "steps": [
    {
     "id": "c1",
     "title": "Open the dash, plug in",
     "sub": "Battery off, harness, names",
     "lessons": [
      "avm",
      "label"
     ]
    },
    {
     "id": "c2",
     "title": "Test on the front seat",
     "sub": "Four pictures, right names, Reverse",
     "lessons": [
      "activation",
      "lens",
      "reverse"
     ]
    },
    {
     "id": "c3",
     "title": "Run the cables",
     "sub": "Check routes, mounts and clearances",
     "lessons": [
      "length",
      "front",
      "rear",
      "door",
      "boot",
      "mirror"
     ]
    },
    {
     "id": "c4",
     "title": "Fix the cameras",
     "sub": "Tape first, then for good",
     "lessons": [
      "fix",
      "permanent",
      "close",
      "mounted"
     ]
    },
    {
     "id": "c5",
     "title": "Set up the view from above",
     "sub": "Cloths, numbers, corners",
     "lessons": [
      "space",
      "mats",
      "dimensions",
      "corners",
      "seams"
     ]
    },
    {
     "id": "c6",
     "title": "Last check",
     "sub": "Before everyday driving",
     "lessons": [
      "checkdrive"
     ]
    }
   ],
   "finish": {
    "title": "Cameras done.",
    "lead": "Before everyday driving:",
    "ticks": [
     "In R the new rear picture shows by itself",
     "All four pictures are live and have the right names",
     "Doors, mirrors, windows and trunk move freely",
     "No warning light stays on"
    ],
    "end": "All four? Use the car as usual. After the first rain, feel for water in the trunk and on the front carpet.",
    "next": [
     [
      "Something’s wrong",
      "#fault"
     ]
    ]
   }
  }
 ],
 "buy": {
  "n": 1,
  "name": "Buy",
  "title": "What to buy",
  "lead": "Buy together. Install the screen first.",
  "products": [
   {
    "id": "screen",
    "name": "13.3-inch screen",
    "model": "Joying JY-UTS23N12",
    "has": "Joying matched the frame and plug-in harness to your dash photos. Include the order note below.",
    "price": 646,
    "url": "https://www.joyingauto.com/universal-car-radio/single-din-car-stereo/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html",
    "action": "Shop on Joying"
   },
   {
    "id": "cams",
    "name": "360° camera kit",
    "model": "Front, rear, left and right",
    "has": "Add once on the screen page. Includes the camera harness and activation.",
    "price": 110,
    "url": "https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html",
    "action": "Kit details"
   }
  ],
  "priceNote": "Listed Dec 29, 2026 in USD. Check the total at checkout. Tax, shipping, tools and mats are separate.",
  "ask": "Paste this at checkout. Reply to Joying with your order number right away so they hold shipment for photo approval.",
  "message": "US 2025 Altima SR AWD 2.5L, 8-inch two-knob radio, CAMERA button, non-Bose, one factory rear camera. Include the matched frame and plug-in harness for JY-UTS23N12, plus one complete 360 kit with harness and activation. As agreed, hold shipment until I approve photos of the frame, harness and CAN decoder. Please send fitting instructions, bolt locations, decoder profile, factory camera supply in volts and reverse-trigger wiring. I’ll use the factory camera first. Please send the sedan preset diagram and bumper gaps and check VseeKan Auto 3D 4Cloth with 60 cm squares, two 4.4 × 1.2 m mats and two 1.6 × 1.2 m mats.",
  "folds": [
   {
    "id": "tools",
    "title": "My tools",
    "text": "Select what you have. Your list stays on this device.",
    "items": [
     {
      "name": "Plastic trim tools",
      "text": "Pittsburgh 64126 · 5 pieces with thin and hooked tips",
      "url": "https://www.harborfreight.com/trim-and-molding-tool-set-5-piece-64126.html",
      "lesson": "tool-bits",
      "price": 8.99,
      "group": 0
     },
     {
      "name": "10 mm socket, ratchet, short extension",
      "text": "Pittsburgh 63460 · ¼-in drive with extensions. In store only.",
      "url": "https://www.harborfreight.com/21-piece-high-visibility-14-drive-metric-socket-set-67998.html",
      "lesson": "tool-socket",
      "price": 16.99,
      "group": 0
     },
     {
      "name": "Phillips screwdrivers",
      "text": "Pittsburgh 61344 · #0, #1, #2 and flat tips. Match the screws.",
      "url": "https://www.harborfreight.com/hand-tools/tool-sets/screwdriver-sets/assorted/cushion-grip-screwdriver-set-12-piece-61344.html",
      "lesson": "tool-bits",
      "price": 7.99,
      "group": 0
     },
     {
      "name": "Headlamp or flashlight",
      "text": "Luminar 70768 · 100 lumens, batteries included",
      "url": "https://www.harborfreight.com/100-lumen-swivel-lens-led-headlamp-70768.html",
      "lesson": "tool-bits",
      "price": 3.99,
      "group": 0
     },
     {
      "name": "Inch-pound torque wrench",
      "text": "Pittsburgh Pro 63881 · Borrow or buy. Use only with the correct Nissan spec in range.",
      "url": "https://www.harborfreight.com/14-in-drive-20-to-200-in-lb-click-torque-wrench-63881.html",
      "lesson": "tool-torque",
      "price": 17.99,
      "group": 0
     },
     {
      "name": "Two rubber wheel chocks",
      "text": "Haul-Master 96479 · Add 2 singles at $7.49 each.",
      "url": "https://www.harborfreight.com/solid-rubber-wheel-chock-96479.html",
      "lesson": "tool-safegear",
      "price": 14.98,
      "group": 1
     },
     {
      "name": "Clear safety glasses",
      "text": "Western Safety 99762",
      "url": "https://www.harborfreight.com/safety/vision-protection/safety-glasses/safety-glasses-clear-99762.html",
      "lesson": "tool-safegear",
      "price": 2.99,
      "group": 1
     },
     {
      "name": "Nylon retaining strap",
      "text": "Storehouse 69074 · 10 in hook-and-loop ties to secure the loose lead",
      "url": "https://www.harborfreight.com/10-in-hook-and-loop-cable-ties-20-pack-69074.html",
      "lesson": "tool-safegear",
      "price": 6.99,
      "group": 1
     },
     {
      "name": "Dry rubber glove",
      "text": "Hardy 64183 · Cover the disconnected clamp only. No live work.",
      "url": "https://www.harborfreight.com/Latex-Cleaning-Gloves-2-Pair-LargeX-Large-64183.html",
      "lesson": "tool-safegear",
      "price": 2.99,
      "group": 1
     },
     {
      "name": "Two thick towels",
      "text": "Threshold Spa Plush · Use clean towels from home or add 2.",
      "url": "https://www.target.com/p/-/A-88230147",
      "lesson": "tool-safegear",
      "group": 1
     },
     {
      "name": "Painter’s tape",
      "text": "ScotchBlue Original · Protect trim and label plugs.",
      "url": "https://www.target.com/p/-/A-13805472",
      "lesson": "tool-safegear",
      "group": 1
     },
     {
      "name": "Metric ruler",
      "text": "Enday flexible 30 cm ruler · Check the 100 mm print bars.",
      "url": "https://www.target.com/p/-/A-88620130",
      "lesson": "size",
      "group": 2
     },
     {
      "name": "Paper scissors",
      "text": "up&up 8 in · For the printed template only",
      "url": "https://www.target.com/p/-/A-14788023",
      "lesson": "size",
      "price": 1.99,
      "group": 2
     },
     {
      "name": "Letter paper",
      "text": "up&up 8½ × 11 in · Use your own if available.",
      "url": "https://www.target.com/p/-/A-75001545",
      "lesson": "size",
      "group": 2
     },
     {
      "name": "Wooden toothpick",
      "text": "up&up round wooden picks · For the small selector switch",
      "url": "https://www.target.com/p/-/A-21464728",
      "lesson": "mount",
      "price": 3.39,
      "group": 2
     },
     {
      "name": "Fine marker",
      "text": "Black Sharpie · Label the tape and screw bags.",
      "url": "https://www.target.com/p/-/A-14790195",
      "lesson": "plugs",
      "group": 2
     },
     {
      "name": "Resealable bags",
      "text": "up&up quart storage bags · Keep each set of fasteners separate.",
      "url": "https://www.target.com/p/-/A-14730775",
      "lesson": "screws",
      "group": 2
     },
     {
      "name": "Magnetic pickup · optional",
      "text": "Gordon 94614 · 19 in flexible pickup for dropped bolts",
      "url": "https://www.harborfreight.com/flexible-magnetic-pickup-tool-94614.html",
      "lesson": "screws",
      "price": 9.99,
      "group": 2
     },
     {
      "name": "Electrical tape",
      "text": "STIKTEK 63239 · ¾ in. Keep painter’s tape for labels only.",
      "url": "https://www.harborfreight.com/electrical/electrician-s-tools/electrical-tape/60-ft-x-34-in-industrial-grade-electrical-tape-63239.html",
      "lesson": "usb",
      "price": 1.99,
      "group": 2
     },
     {
      "name": "Metric tape measure",
      "text": "Crescent Lufkin L625CME-02 · 8 m / 26 ft",
      "url": "https://www.homedepot.com/p/327511591",
      "lesson": "tool-measurekit",
      "group": 3
     },
     {
      "name": "String for centering",
      "text": "Everbilt 70077 · Cotton twine or string from home",
      "url": "https://www.homedepot.com/p/300019713",
      "lesson": "tool-measurekit",
      "group": 3
     },
     {
      "name": "Alcohol wipes",
      "text": "Walgreens 70% · Only on surfaces approved for this cleaner.",
      "url": "https://www.walgreens.com/store/c/walgreens-70-isopropyl-alcohol-wipes/ID=prod6167018-product",
      "lesson": "tool-measurekit",
      "group": 3
     },
     {
      "name": "Cable ties",
      "text": "Storehouse 34635 · 8 in nylon ties",
      "url": "https://www.harborfreight.com/electrical/electrician-s-tools/cable-management/8-inch-black-cable-ties-pack-of-100-34635.html",
      "lesson": "tool-measurekit",
      "group": 3
     },
     {
      "name": "Interior harness tape",
      "text": "tesa 51608 · Cabin use only",
      "url": "https://sierramadrecollection.com/products/wire-harness-tape-tesa-51608-25-m-x-19-mm-roll-51608-00001-00",
      "lesson": "tool-measurekit",
      "group": 3
     },
     {
      "name": "Nylon fish tape · optional",
      "text": "Ideal 31-075 · Borrow if needed for an approved route.",
      "url": "https://www.lowes.com/pd/IDEAL-50-Feet-Nylon-Fish-tape/5016092647",
      "lesson": "tool-measurekit",
      "group": 3
     },
     {
      "name": "USB stick · optional",
      "text": "SanDisk Cruzer Blade 16 GB · For calibration export if supported",
      "url": "https://oempcworld.com/products/sandisk-cruzer-blade-16gb-sdcz50-016g-b35-usb-2-0-flash-drive",
      "lesson": "seams",
      "group": 3
     }
    ],
    "links": []
   },
   {
    "id": "extras",
    "title": "Only if a part is missing",
    "text": "Check the delivered kit first. Do not order a second frame or a Connects2 interface by default.",
    "items": [
     {
      "name": "Metra 40-NI13 antenna adapter",
      "text": "Compare both plugs first. This is a candidate if the supplied antenna adapter does not match.",
      "url": "https://www.metraonline.com/part/40-NI13"
     },
     {
      "name": "Spare 15 amp fuse",
      "text": "The radio box has one blue 15 amp fuse. Keep the same size, never a bigger one.",
      "lesson": "fault"
     },
     {
      "name": "Longer screen cable, 1 meter",
      "text": "Only if the approved mounting position needs it. Request the matching cable from Joying."
     }
    ],
    "links": [
     [
      "Metra parts for the 2025 Altima",
      "https://www.metraonline.com/vehicle-fit-guide/2025/Nissan/Altima"
     ],
     [
      "Metra drawing of this dash",
      "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
     ],
     [
      "Nissan service information for torque specs",
      "https://www.nissan-techinfo.com/?tab=subscriptions"
     ]
    ]
   },
   {
    "id": "returns",
    "title": "Delivery & returns",
    "text": "Joying agreed to cancel for a full refund before shipment if the parts do not match. They also accept a receiver return for fit or function problems found in a powered bench test or unmodified test fit.",
    "items": [
     {
      "name": "Direct orders from Joying",
      "text": "Ask Joying before returning anything. Keep the parts in their original condition and save the packaging. You pay return shipping. The 30 days start when you sign for delivery."
     }
    ],
    "links": [
     [
      "Joying return rules",
      "https://www.joyingauto.com/return-and-warranty"
     ]
    ]
   },
   {
    "id": "joying",
    "title": "Joying’s fit information",
    "text": "Reviewed December 29, 2026. Compare the delivered parts with the approved photos.",
    "items": [
     {
      "name": "Frame and harness",
      "text": "Joying promised the matched parts, frame photos and fitting instructions. Check the real bracket, bolt locations, harness and decoder before installation."
     },
     {
      "name": "Controls and USB",
      "text": "Joying expects most steering buttons to work. Test both front ports. No USB extension cable is included."
     },
     {
      "name": "Reverse",
      "text": "The factory camera is for screen-only use. With the 360 kit connected, use its new rear camera. The factory camera voltage and exact trigger wire were not specified."
     },
     {
      "name": "Calibration",
      "text": "Joying specified sedan mats, sold separately. This set resembles the small-square layout in its demo. Confirm the print on your receiver version. Never choose by picture number alone."
     }
    ],
    "links": [
     [
      "Joying’s layout menu",
      "https://www.youtube.com/watch?v=Ezh44it_B5g&t=151s"
     ]
    ]
   },
   {
    "id": "fit",
    "title": "Before you fit the screen",
    "text": "Verify the mount, harness and camera power before connecting. With the 360 kit disconnected, test the original camera in Normal reverse. Never drive without a working rear view.",
    "items": [
     {
      "name": "When the cameras are installed",
      "text": "Use AVM 360 and AHD 1080P25. Test while parked. Reverse must automatically show the new rear view alone."
     }
    ]
   }
  ],
  "order": "On the screen page, select “A complete set of 360 camera” once under Optional accessories.",
  "mat": {
   "name": "Sedan calibration mats",
   "model": "VseeKan · Auto 3D 4Cloth",
   "price": "$52.29",
   "url": "https://www.aliexpress.us/item/3256808214633387.html",
   "text": "The listing may open on “Manual 2D 2Cloth”. Choose one “Auto 3D 4Cloth” set only if Joying confirms the preset.",
   "detail": "Match two 4.4 × 1.2 m mats, two 1.6 × 1.2 m side mats, checkerboard centers and 60 cm black end squares.",
   "action": "View mat listing",
   "status": "Confirm pattern first"
  },
  "delivery": "Request activation on arrival. Test all four views before modifying parts. Report issues promptly within 30 days of signed delivery.",
  "fit": "Verify the mount, harness and camera power before connecting. With the 360 kit disconnected, test the original camera in Normal reverse. Never drive without a working rear view.",
  "home": "Gather your phone and cable, car key, paper and pen, and a padded box for the original radio. Print the screen template at actual size. Both test bars must measure 100 mm.",
  "cameraPrep": "Bring eight full water bottles to hold the mats, a broom, clean cloths, a large printed sign and paper towels. Use the existing holder only if it fits. Check the actual camera mounts and cable routes before buying any cutter, sealant or extra hardware.",
  "groups": [
   {
    "name": "Screen tools",
    "lead": "The first three cover trim and radio removal ($33.97). Tick what you own. Tap a name to shop."
   },
   {
    "name": "Safety & protection",
    "lead": "For the battery, trim and parked Reverse test. No drill or cutting tools for the screen."
   },
   {
    "name": "Measure & organize",
    "lead": "Use what you already have. A magnetic pickup is optional."
   },
   {
    "name": "Camera supplies",
    "lead": "Reuse your drill. Wait for the mounts and cable route before choosing any cutter, seal or pull tool."
   }
  ]
 },
 "more": [
  [
   "fault",
   "Something wrong?"
  ],
  [
   "restore",
   "Put the old radio back"
  ]
 ],
 "lessons": {
  "look": {
   "title": "Check your radio",
   "lines": [
    {
     "do": "Sit in the driver’s seat.",
     "how": "Nothing comes apart today. Look at the factory screen in the middle of the dash."
    },
    {
     "do": "Find two knobs and a CAMERA button.",
     "how": "The 8-inch radio has a round knob on each side. The word CAMERA is in the row of buttons below."
    },
    {
     "do": "Look just below the screen.",
     "how": "You should see two air vents. Between them are the hazard button with its red triangle and the passenger air bag light."
    },
    {
     "do": "Check the window sticker or equipment list.",
     "how": "It should say SR, all-wheel drive and six speakers, with no Bose. Then take a straight photo of your dash."
    },
    {
     "do": "Pause if your radio is different.",
     "how": "A 7-inch or 12.3-inch screen, or Bose sound, needs different parts. Check the fit before opening the dash."
    }
   ],
   "tip": "If there is an SOS button up by the map lights, never press it as a test.",
   "tools": [
    {
     "name": "Window sticker or equipment list",
     "why": "Shows the trim, the speakers and the radio.",
     "lesson": "",
     "when": "Before fitting · At home"
    },
    {
     "name": "Phone",
     "why": "Takes the straight dash photo that Joying needs.",
     "lesson": "",
     "when": "Before fitting · Driver’s seat"
    }
   ],
   "decision": [
    "Two knobs, a CAMERA button, six speakers and no Bose.",
    "A 7-inch or 12.3-inch screen, or the word Bose on a speaker.",
    "Keep the dash closed. Check which frame and harness fit your radio.",
    "kit"
   ],
   "sources": [
    [
     "Nissan owner’s manual, dash, page 16",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=16"
    ],
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Nissan list of 2025 Altima equipment",
     "https://usa.nissannews.com/en-US/releases/2025-nissan-altima-specifications"
    ],
    [
     "Joying screen page",
     "https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html"
    ],
    [
     "Nissan owner’s manual, SOS button, page 164",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=164"
    ]
   ]
  },
  "baseline": {
   "title": "Write down what works today",
   "lines": [
    {
     "do": "Turn the ignition on, engine off.",
     "how": "Press START once without touching the brake. The air bag light in the gauges goes out after about 7 seconds."
    },
    {
     "do": "Test the sound and your phone.",
     "how": "Play three radio stations and make a call. Plug your phone into both front USB ports and write down which one works."
    },
    {
     "do": "Press every steering wheel button once.",
     "how": "Write down what each one does. Listen for the seat belt chime and the turn signal too."
    },
    {
     "do": "Look at the backup picture in R.",
     "how": "Trunk closed, parking brake on, wheels chocked, nobody behind the car. Hold the foot brake, shift to R, then go back to P."
    },
    {
     "do": "Switch off and open the driver’s door.",
     "how": "Note when the screen goes dark. Write down anything that already fails, so you do not blame the new screen later."
    }
   ],
   "tip": "If you pay for satellite radio, photograph its radio ID now, because the new screen does not play it.",
   "tools": [
    {
     "name": "Two wheel chocks",
     "why": "Keep the car still while you shift to R.",
     "lesson": "tool-safegear",
     "when": "Before the Reverse test · At one wheel"
    },
    {
     "name": "Phone and its cable",
     "why": "Test calls and both front USB ports.",
     "lesson": "",
     "when": "Before you switch off · Driver’s seat"
    },
    {
     "name": "Paper and pen",
     "why": "You go through the same list with the new screen.",
     "lesson": "",
     "when": "Before you start · Driver’s seat"
    }
   ],
   "decision": [
    "Your list shows how the sound, the buttons, the phone and Reverse work today.",
    "The air bag light stays on, or something already fails.",
    "Have an air bag fault fixed first. Write down every other fault and go on.",
    "records"
   ],
   "sources": [
    [
     "Nissan owner’s manual, START button, page 278",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=278"
    ],
    [
     "Nissan owner’s manual, air bag light, page 98",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=98"
    ],
    [
     "Nissan owner’s manual, backup camera, page 227",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=227"
    ],
    [
     "Nissan owner’s manual, USB ports, page 167",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=167"
    ],
    [
     "Nissan owner’s manual, power after switching off, page 280",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=280"
    ]
   ]
  },
  "plan": {
   "title": "Plan the day and the place",
   "lines": [
    {
     "do": "Keep one full day free.",
     "how": "A shop quoted 4 to 6 hours for the screen. It is your first time, so start in the morning."
    },
    {
     "do": "Choose flat, dry ground.",
     "how": "Leave room to open the hood, both front doors and the trunk. You need good light and no rain."
    },
    {
     "do": "Arrange another ride for that day.",
     "how": "The car has no power while you work. If something is missing, it may have to stay parked overnight."
    },
    {
     "do": "Do the cameras on another day.",
     "how": "A shop quoted 2 to 3 days for them. You can drive in between, once the backup camera shows on the new screen."
    },
    {
     "do": "Leave the car parked if it gets late.",
     "how": "Keep the battery clamp covered and go on the next day. You can also put the old radio back."
    }
   ],
   "tip": "The last camera job needs flat, empty ground of about 33 by 20 feet, so keep an eye out for that place now.",
   "tools": [
    {
     "name": "Tape measure",
     "why": "Shows if doors, hood and trunk can open fully.",
     "lesson": "tool-measurekit",
     "when": "Before the work day · Around the car"
    },
    {
     "name": "Another ride",
     "why": "You may need a part from a store.",
     "lesson": "",
     "when": "Before the work day · At home"
    }
   ],
   "decision": [
    "You have a free day, flat dry ground and another ride.",
    "Rain, a slope, or a door that cannot open fully.",
    "Pick another day or another place.",
    "size"
   ],
   "sources": [
    [
     "Nissan owner’s manual, size of the car, page 528",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=528"
    ],
    [
     "Space for the last camera job",
     "#space"
    ],
    [
     "Put the old radio back",
     "#restore"
    ]
   ]
  },
  "size": {
   "title": "Try the paper screen",
   "lines": [
    {
     "do": "Print both pages at 100 percent.",
     "how": "The test bar on each page must be exactly 10 centimeters long. If it is not, print again at actual size."
    },
    {
     "do": "Cut both pages out and join them.",
     "how": "Tape them edge to edge at the dashed lines. The paper is now as big as the new screen, 310 by 192 millimeters."
    },
    {
     "do": "Hold it in front of the old screen.",
     "how": "Sit in the driver’s seat with the car off. Center the paper and keep both lower edges level."
    },
    {
     "do": "Check what it covers.",
     "how": "You should see the road, the gauges and the passenger air bag light. You should reach the vents, hazard button and heater knobs."
    },
    {
     "do": "Take the paper away.",
     "how": "Never drive with it or mark holes with it. If it blocks a control, a warning light or your view, stop before fitting."
    }
   ],
   "tip": "Do not leave the white paper on the dash, because its reflection can disturb the camera behind the windshield.",
   "tools": [
    {
     "name": "Paper screen",
     "why": "Shows how much of the dash the new screen covers.",
     "lesson": "",
     "when": "Before fitting · Printed at home"
    },
    {
     "name": "Ruler, scissors and tape",
     "why": "Check the bar, cut the pages and join them.",
     "lesson": "",
     "when": "Before the test · At a table"
    }
   ],
   "decision": [
    "You see the road and all lights, and you reach every control.",
    "The paper hides a light or blocks a control you use.",
    "Keep the dash closed. Resolve the obstruction before fitting the screen.",
    "kit"
   ],
   "sources": [
    [
     "Paper screen to print",
     "Paper-Screen.pdf"
    ],
    [
     "Joying drawing with sizes",
     "https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%2819%29.jpg"
    ],
    [
     "Short video: 13.3-inch screen in a 2020 Altima",
     "https://www.youtube.com/watch?v=tO8WDwSYiLU"
    ],
    [
     "Nissan owner’s manual, dash, page 16",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=16"
    ],
    [
     "Nissan owner’s manual, windshield camera and glare, page 387",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=387"
    ]
   ]
  },
  "layout": {
   "title": "Count the parts in the box",
   "lines": [
    {
     "do": "Lay everything on a towel.",
     "how": "Do this on a table, before you touch the car. Keep the box and all the bags."
    },
    {
     "do": "Find the screen and the radio box.",
     "how": "The screen is a thin piece of black glass. The radio box is silver metal with a fan on top and a flat cable."
    },
    {
     "do": "Find the two black plastic parts.",
     "how": "One is the frame that holds the screen. The other has a wing on each side and covers the gap behind it."
    },
    {
     "do": "Find the harness with its small box.",
     "how": "It is a bundle of wires with plugs. It joins your car to the radio box, so nothing gets cut."
    },
    {
     "do": "Check the small parts.",
     "how": "Compare the screws, brackets, antennas and microphone with your packing list. Joying says there is no USB extension cable.",
     "confirm": "what is in your box"
    }
   ],
   "tip": "Check the actual packing list. Keep the box and photograph any missing or damaged item on arrival.",
   "tools": [
    {
     "name": "Towel",
     "why": "Keeps the glass free of scratches.",
     "lesson": "tool-safegear",
     "when": "Before you unpack · On a table"
    },
    {
     "name": "Phone",
     "why": "One photo of all parts together.",
     "lesson": "",
     "when": "Before you unpack · On a table"
    }
   ],
   "decision": [
    "Screen, radio box, frame, winged cover and harness are here and look new.",
    "A part is missing, bent or scratched.",
    "Send Joying the photo and wait. Do not open the dash.",
    "computer"
   ],
   "sources": [
    [
     "Joying screen page",
     "https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html"
    ],
    [
     "Joying video: this screen kit for another car",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=58s"
    ],
    [
     "Joying return rules",
     "https://www.joyingauto.com/return-and-warranty"
    ],
    [
     "Joying picture of the fan",
     "https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%289%29.jpg"
    ]
   ]
  },
  "computer": {
   "title": "Find the right harness",
   "lines": [
    {
     "do": "Look for two car harnesses.",
     "how": "Some kits hold two that look the same. The wrong one can blow a fuse."
    },
    {
     "do": "Read the label on every white plug.",
     "how": "Yours is the one for the factory 8-inch screen. A label with 7 inch or only a year is not enough.",
     "confirm": "label on your harness"
    },
    {
     "do": "Check the harness against the order.",
     "how": "Joying matched the dash photos. Verify the actual plug labels and factory camera power before connecting anything."
    },
    {
     "do": "Check the adapters.",
     "how": "Look for the antenna adapter and the factory camera plug. The front USB adapter may vary.",
     "confirm": "all three are in your box"
    },
    {
     "do": "Put any spare harness aside.",
     "how": "Mark its bag clearly. Stop if the plugs or camera power are uncertain."
    }
   ],
   "tip": "A matching dash photo helps identify the kit. It cannot establish the camera supply voltage.",
   "tools": [
    {
     "name": "Phone",
     "why": "Takes a sharp photo of the label.",
     "lesson": "",
     "when": "Before you plug in anything · On the table"
    },
    {
     "name": "Bag and marker",
     "why": "Keep the wrong harness away from the car.",
     "lesson": "",
     "when": "Before you plug in anything · On the table"
    }
   ],
   "decision": [
    "Plug labels and camera power match the documented requirements.",
    "The wrong screen size, an unidentified plug or unknown camera power.",
    "Leave the radio unplugged. Verify the harness and power specification. Never apply a guessed voltage.",
    "kit"
   ],
   "sources": [
    [
     "Video: two harnesses, one blown fuse",
     "https://www.youtube.com/watch?v=MutjcZTvV44&t=469s"
    ],
    [
     "Video: 2019 Altima, new screen",
     "https://www.youtube.com/watch?v=6aU-nLMSpKc"
    ],
    [
     "Metra 40-NI13 antenna adapter",
     "https://www.metraonline.com/part/40-NI13"
    ],
    [
     "Joying screen page",
     "https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html"
    ],
    [
     "Nissan parts drawings, 2025 Altima SR",
     "https://parts.nissanusa.com/v-2025-nissan-altima--sr--2-5l-l4-gas/electrical--antenna-and-radio"
    ]
   ]
  },
  "tools": {
   "title": "Lay out your tools",
   "lines": [
    {
     "do": "Lay out the tools for the dash.",
     "how": "You need plastic trim tools, a 10 mm socket, a ratchet, a short extension, a Phillips screwdriver and a flashlight."
    },
    {
     "do": "Add a magnet, a small bag and a ruler.",
     "how": "The magnet on a stick picks up a dropped bolt. The bag keeps the four bolts together, and the ruler measures the dash opening."
    },
    {
     "do": "Get two thick towels and painter’s tape.",
     "how": "One towel covers the shifter, the other is for the new screen. The tape protects the dash and marks the plugs."
    },
    {
     "do": "Put the battery things beside them.",
     "how": "Take safety glasses, a dry rubber glove, a strap and two wheel chocks. A small torque wrench helps with the battery nut."
    },
    {
     "do": "Save this guide on your phone.",
     "how": "The PDF opens without a signal. Charge the phone too, because you need its camera all day."
    }
   ],
   "tip": "You do not need your drill for the screen.",
   "tools": [
    {
     "name": "10 mm socket, ratchet, short extension",
     "why": "Fit the four radio bolts and the battery nut.",
     "lesson": "tool-socket",
     "when": "Before you start · Tool table"
    },
    {
     "name": "Plastic trim tools and Phillips screwdriver",
     "why": "Lift the cover without marks.",
     "lesson": "tool-bits",
     "when": "Before you start · Tool table"
    },
    {
     "name": "Small torque wrench",
     "why": "Nice to have for the battery nut.",
     "lesson": "tool-torque",
     "when": "Before you start · Tool table"
    },
    {
     "name": "Glasses, glove, strap, chocks, towels",
     "why": "Keep you and the car safe.",
     "lesson": "tool-safegear",
     "when": "Before you start · Tool table"
    }
   ],
   "decision": [
    "Every tool lies on the table and the socket fits the ratchet.",
    "A tool is missing, or the socket falls off the extension.",
    "Buy or borrow it before the work day.",
    "tool-socket"
   ],
   "sources": [
    [
     "This guide as a PDF",
     "Altima-Install-Guide.pdf"
    ],
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Nissan battery steps, page 6",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6"
    ]
   ]
  },
  "records": {
   "title": "Check recalls, save two pages",
   "lines": [
    {
     "do": "Look up your car for recalls.",
     "how": "The check is free and needs the number at the windshield. If a door or air bag recall is open, see the dealer first."
    },
    {
     "do": "Ask the dealer about campaign PD124.",
     "how": "Some early 2025 cars could drain the battery while parked. Nissan has a computer update for them."
    },
    {
     "do": "Save Metra’s drawing of your dash.",
     "how": "Its second page shows the cover behind the screen and the four bolts. The link is under Sources."
    },
    {
     "do": "Save Nissan’s battery page.",
     "how": "It shows the small 10 mm nut and both waits of 3 minutes. The link is under Sources too."
    },
    {
     "do": "Watch one video of the same dash.",
     "how": "It shows a 2020 Altima SR. Watch how the cover, the bolts and the plugs come off."
    }
   ],
   "tip": "Nissan’s full repair manual costs 35 dollars for one day, and it is the place to look up how tight the radio bolts go.",
   "tools": [
    {
     "name": "Phone",
     "why": "Keeps both pages with you at the car.",
     "lesson": "",
     "when": "Before the work day · At home"
    },
    {
     "name": "The car’s number",
     "why": "Needed for the recall check, and for nothing else here.",
     "lesson": "",
     "when": "Before the work day · Driver’s side of the windshield"
    }
   ],
   "decision": [
    "No open recall on doors or air bags, and both pages are saved.",
    "A recall is open.",
    "Let the dealer do it first, then come back here.",
    "plan"
   ],
   "sources": [
    [
     "Government recall check",
     "https://www.nhtsa.gov/recalls"
    ],
    [
     "Nissan recall check",
     "https://www.nissanusa.com/owners/recalls-vin.html"
    ],
    [
     "Nissan campaign PD124",
     "https://static.nhtsa.gov/odi/tsbs/2024/MC-11007650-0001.pdf"
    ],
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Nissan battery steps, page 6",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6"
    ],
    [
     "Video: 2020 Altima SR, radio out",
     "https://www.youtube.com/watch?v=Vnq0ivAemcQ"
    ],
    [
     "Nissan repair manual, 35 dollars for one day",
     "https://www.nissan-techinfo.com/?tab=subscriptions"
    ]
   ]
  },
  "kit": {
   "title": "Check the fit before you start",
   "lines": [
    {
     "do": "Hold the new cover next to the old one.",
     "how": "The old one is the black piece behind your screen. The outer edge and both ends must match, but the middle can be taller.",
     "confirm": "new cover matches the old one"
    },
    {
     "do": "Check the frame photos from Joying.",
     "how": "Follow the mounting instructions for your kit. The radio box must never hang from the flat cable.",
     "confirm": "what holds the radio box"
    },
    {
     "do": "Measure the radio box with its plugs.",
     "how": "Write down how deep it is with the plugs in. You will compare it with the hole in the dash."
    },
    {
     "do": "Look for the socket marked AVM360.",
     "how": "It is white, on the back of the radio box, and the four cameras need it later. Photograph all names on the back."
    },
    {
     "do": "Keep every part as it came.",
     "how": "Do not cut, drill or glue anything. Joying only takes back parts that are unchanged."
    }
   ],
   "tip": "One owner of another kit left out the metal bracket, and the whole screen kept falling out of the dash.",
   "tools": [
    {
     "name": "Ruler",
     "why": "Measures the box with its plugs.",
     "lesson": "",
     "when": "Before you open the dash · On the table"
    },
    {
     "name": "Phone",
     "why": "Photos of the frame, the box and all sockets for Joying.",
     "lesson": "",
     "when": "Before you open the dash · On the table"
    }
   ],
   "decision": [
    "The covers match, Joying showed you what holds the box, and the AVM360 socket is there.",
    "No photo of what holds the box, no AVM360 socket, or a cover with other ends.",
    "Keep the dash closed until you have the correct frame, mounting details and AVM360 socket.",
    "layout"
   ],
   "sources": [
    [
     "Joying video: this screen kit for another car",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=58s"
    ],
    [
     "Joying video: back of the 13.3-inch radio box",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=72s"
    ],
    [
     "Short video: why the bracket matters",
     "https://www.youtube.com/watch?v=nBI8WAC4XuI"
    ],
    [
     "Joying drawing with sizes",
     "https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%2819%29.jpg"
    ],
    [
     "Joying return rules",
     "https://www.joyingauto.com/return-and-warranty"
    ]
   ]
  },
  "park": {
   "title": "Get the car ready",
   "lines": [
    {
     "do": "Park on level ground in P.",
     "how": "Set the parking brake. Put one wheel chock in front of a wheel and one behind it."
    },
    {
     "do": "Photograph your radio settings.",
     "how": "Take pictures of the stations, the sound settings, the clock and the gauge settings. They may be gone later."
    },
    {
     "do": "Slide both front seats all the way back.",
     "how": "Power seats do not move without the battery. Take your tools out of the trunk too."
    },
    {
     "do": "Take the metal key out of the fob.",
     "how": "It opens the driver’s door when the battery is off. Unlock all the doors now."
    },
    {
     "do": "Find the hood release and the rod.",
     "how": "The release is low on the driver’s left. The rod that holds the hood goes into the slot on the passenger side."
    }
   ],
   "tip": "Close all windows and keep the metal key in your pocket, because no window moves while the battery is off.",
   "tools": [
    {
     "name": "Two wheel chocks",
     "why": "Keep the car from rolling.",
     "lesson": "tool-safegear",
     "when": "Before anything else · At one wheel"
    },
    {
     "name": "Phone",
     "why": "Photos of the stations and settings.",
     "lesson": "",
     "when": "Before the battery comes off · Driver’s seat"
    },
    {
     "name": "Metal key",
     "why": "Opens the driver’s door without power.",
     "lesson": "",
     "when": "Before the battery comes off · Inside the fob"
    }
   ],
   "decision": [
    "The car cannot roll, the doors are unlocked and your photos are taken.",
    "The hood rod or the metal key is hard to find.",
    "Look at the two manual pages under Sources first.",
    "minus"
   ],
   "sources": [
    [
     "Nissan owner’s manual, hood, page 211",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=211"
    ],
    [
     "Nissan bulletin about the metal key, page 2",
     "https://static.nhtsa.gov/odi/tsbs/2023/MC-10235721-0001.pdf#page=2"
    ],
    [
     "Nissan owner’s manual, trunk without power, page 213",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=213"
    ],
    [
     "Nissan battery steps, page 6",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6"
    ]
   ]
  },
  "minus": {
   "title": "Find the minus clamp",
   "lines": [
    {
     "do": "Open the hood and only look.",
     "how": "The battery is on the driver’s side, behind the air cleaner and beside the brake fluid bottle."
    },
    {
     "do": "Find the minus sign.",
     "how": "It is molded into the battery next to the post nearer the windshield. The red cover belongs to plus and stays shut."
    },
    {
     "do": "Find the small nut on that clamp.",
     "how": "It sits at the split end of the clamp, away from the cable. That is the only nut you will loosen."
    },
    {
     "do": "Look at the black block beside it.",
     "how": "It is a sensor for the battery. It stays on the clamp and stays plugged in."
    },
    {
     "do": "Check for leaks and white crust.",
     "how": "If you see any, have a shop look at the battery first. If it is clean, close the hood for now."
    }
   ],
   "tip": "The cooling fan can start by itself even with the engine off, so keep your hands away from it.",
   "tools": [
    {
     "name": "Flashlight",
     "why": "Finds the minus sign and the small nut.",
     "lesson": "",
     "when": "Before the battery comes off · Under the hood"
    },
    {
     "name": "Safety glasses",
     "why": "Protect your eyes near the battery.",
     "lesson": "tool-safegear",
     "when": "Before you bend over it · Under the hood"
    }
   ],
   "decision": [
    "You can point at the minus sign, the small nut and the sensor.",
    "A leak, white crust, a broken part, or no clear minus sign.",
    "Leave the battery connected and have it checked.",
    "off"
   ],
   "sources": [
    [
     "Nissan drawing of the nut, page 5",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/S/1XS39.PDF#page=5"
    ],
    [
     "Nissan owner’s manual, battery place, page 457",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=457"
    ],
    [
     "Nissan owner’s manual, battery sensor, page 469",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=469"
    ],
    [
     "Nissan owner’s manual, fan and hot engine, page 456",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=456"
    ]
   ]
  },
  "off": {
   "title": "Disconnect the battery",
   "lines": [
    {
     "do": "Pull the hood release, turn the car off and close every door.",
     "how": "Wait three full minutes so the electronics can go to sleep."
    },
    {
     "do": "Put on safety glasses and take off rings and watches.",
     "how": "Open the hood. The battery is on the driver’s side, behind the air cleaner. Find the minus sign."
    },
    {
     "do": "Fit a 10 mm socket on the minus clamp nut beside the post, not the one by the sensor.",
     "how": "Turn it left until the clamp is loose. Keep tools away from the plus side."
    },
    {
     "do": "Lift the clamp straight up, off its post.",
     "how": "Hold the clamp, not the wires or the sensor. Cover it and tie it back so it cannot touch the post."
    },
    {
     "do": "Wait three more minutes before you unplug anything.",
     "how": "Keep the key away and leave the car off until the work is finished.",
     "stop": true
    }
   ],
   "tip": "Leave the doors and the locks alone during the second wait.",
   "tools": [
    {
     "name": "Safety glasses",
     "why": "Wear them the whole time you work at the battery.",
     "lesson": "tool-safegear",
     "when": "Before battery work · At the battery"
    },
    {
     "name": "10 mm socket and ratchet",
     "why": "Fits the nut on the minus clamp, beside the post.",
     "lesson": "tool-socket",
     "when": "After the first wait · Minus clamp nut"
    },
    {
     "name": "Dry rubber glove and strap",
     "why": "Cover the loose clamp and hold it away from the post.",
     "lesson": "tool-safegear",
     "when": "As soon as the clamp is off · Minus clamp"
    },
    {
     "name": "Timer",
     "why": "Two waits of 3 minutes each.",
     "lesson": "",
     "when": "During both waits · Doors closed"
    }
   ],
   "decision": [
    "The minus clamp is off, covered and tied back, and both 3 minute waits are done.",
    "The nut will not turn, the clamp is damaged, or you cannot tell plus from minus.",
    "Leave the plus side alone. If the minus clamp is already off, keep it covered and tied back, and get help.",
    "minus"
   ],
   "sources": [
    [
     "Nissan battery steps, page 6",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6"
    ],
    [
     "Nissan drawing of the nut, page 5",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/S/1XS39.PDF#page=5"
    ],
    [
     "Nissan bulletin, taped clamp and second wait, page 3",
     "https://static.nhtsa.gov/odi/tsbs/2023/MC-10240538-0001.pdf#page=3"
    ],
    [
     "Nissan owner’s manual, battery warnings, page 468",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=468"
    ],
    [
     "Nissan owner’s manual, battery sensor, page 469",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=469"
    ]
   ]
  },
  "cover": {
   "title": "Take off the cover",
   "lines": [
    {
     "do": "Lay a thick towel over the shifter.",
     "how": "Cover the console too. Put painter’s tape on the dash along the cover, so no tool leaves a mark."
    },
    {
     "do": "Find the outer edge of the cover.",
     "how": "Match the removal drawing to the black cover behind the screen. Use a plastic tool only at a confirmed edge, away from the glass."
    },
    {
     "do": "Check both ends before lifting.",
     "how": "If either end resists, shine a light into the gap. Stop until you can identify what still holds it."
    },
    {
     "do": "Lift the released cover clear.",
     "how": "Follow the confirmed release direction. Protect the thin edge beside the glass.",
     "confirm": "clip count and locations"
    },
    {
     "do": "Check all four clips.",
     "how": "Set the cover aside. If a clip is missing, check the gap behind the radio with your light before continuing."
    }
   ],
   "tip": "Keep the tool at the confirmed cover edge, clear of the passenger air bag area under the dash top.",
   "tools": [
    {
     "name": "Plastic trim tools",
     "why": "Lift only at a confirmed outer edge.",
     "lesson": "tool-bits",
     "when": "Before you lift anything · Behind the screen"
    },
    {
     "name": "Thick towel and painter’s tape",
     "why": "Protect the shifter, the console and the dash.",
     "lesson": "tool-safegear",
     "when": "Before you lift anything · Dash and console"
    },
    {
     "name": "Flashlight",
     "why": "Shows the lock and the clips in the gap.",
     "lesson": "",
     "when": "While you lift · Both ends of the cover"
    }
   ],
   "decision": [
    "The cover is off in one piece and every clip is accounted for.",
    "Creaking, white plastic, or an end that will not rise.",
    "Stop. Check the drawing and identify the retainer before trying again.",
    "tool-bits"
   ],
   "sources": [
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Video: 2020 Altima SR, radio out",
     "https://www.youtube.com/watch?v=Vnq0ivAemcQ"
    ],
    [
     "Video: 2023 Altima, slim radio box",
     "https://www.youtube.com/watch?v=3qdXucwe3QU"
    ],
    [
     "Nissan owner’s manual, passenger air bag, page 73",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=73"
    ]
   ]
  },
  "screws": {
   "title": "Take out the four bolts",
   "lines": [
    {
     "do": "Shine a light beside the screen.",
     "how": "The gap on each side hides two 10 mm bolts. One is high up, the other sits deeper."
    },
    {
     "do": "Check the lower pair first.",
     "how": "The inward angle of the brackets can hide them. Use the extension only if it clears the glass."
    },
    {
     "do": "Support the radio and remove the bolts.",
     "how": "Seat the socket squarely on each bolt. Follow the removal order for your brackets."
    },
    {
     "do": "Keep holding the radio.",
     "how": "Keep the chassis steady as the last bolt comes out. Stop if you cannot reach a bolt squarely."
    },
    {
     "do": "Put all four bolts in one bag.",
     "how": "Write radio on the bag. If one fell, find it now, before you move anything."
    }
   ],
   "tip": "Match all four bolt locations to the drawing. Stop if the hardware differs.",
   "tools": [
    {
     "name": "10 mm socket, ratchet, short extension",
     "why": "Reaches the two lower bolts without touching the glass.",
     "lesson": "tool-socket",
     "when": "Before you loosen anything · Both sides of the screen"
    },
    {
     "name": "Magnet on a stick",
     "why": "Picks up a bolt that slips away.",
     "lesson": "",
     "when": "While you loosen · In the gaps"
    },
    {
     "name": "Flashlight",
     "why": "Shows the two deeper bolts.",
     "lesson": "",
     "when": "Before you loosen anything · In the gaps"
    },
    {
     "name": "Small bag",
     "why": "Keeps the four bolts together.",
     "lesson": "",
     "when": "As each one comes out · Beside you"
    }
   ],
   "decision": [
    "All four bolts are in the bag and the radio can move.",
    "The socket slips, a bolt fell, or you see another kind of head.",
    "Stop turning and look with the light. Take a photo if the head is not a 10 mm one.",
    "tool-socket"
   ],
   "sources": [
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Video: 2020 Altima SR, the bolts",
     "https://www.youtube.com/watch?v=Vnq0ivAemcQ&t=255s"
    ],
    [
     "Nissan repair manual, 35 dollars for one day",
     "https://www.nissan-techinfo.com/?tab=subscriptions"
    ]
   ]
  },
  "plugs": {
   "title": "Slide the radio out, unplug it",
   "lines": [
    {
     "do": "Slide the radio straight toward you.",
     "how": "Hold the metal body. Move it only far enough to reach the plugs, with slack in the wires."
    },
    {
     "do": "Set the radio on a padded support.",
     "how": "Support the metal body and leave slack in the wires. Photograph and number each plug and socket."
    },
    {
     "do": "Release only the radio plugs you identified.",
     "how": "Match each plug to your photo. Release its latch and pull on the plug body, without pulling the wires.",
     "confirm": "plug layout and release type"
    },
    {
     "do": "Stop if a plug resists.",
     "how": "Check for a second lock or latch. Leave yellow or orange plugs and any air bag wiring alone.",
     "stop": true
    },
    {
     "do": "Put the old radio in a box.",
     "how": "Add the old cover. Keep the four bolts out, and the metal side brackets too if Joying asked for them."
    }
   ],
   "tip": "Photograph the actual model label so Joying can match your radio to the harness.",
   "tools": [
    {
     "name": "Phone",
     "why": "One photo of the whole back before you unplug.",
     "lesson": "",
     "when": "Before you unplug · Back of the radio"
    },
    {
     "name": "Painter’s tape and marker",
     "why": "Number each plug and its socket.",
     "lesson": "",
     "when": "Before you unplug · Back of the radio"
    },
    {
     "name": "Padded box",
     "why": "Your way back to the factory radio.",
     "lesson": "",
     "when": "After you unplug · Away from the car"
    }
   ],
   "decision": [
    "Every radio plug is off, numbered and photographed. The wires stayed slack.",
    "The radio catches on one side or a plug will not move.",
    "Stop and inspect the fasteners and plug lock. Get the correct instructions if you cannot identify the cause.",
    "screws"
   ],
   "sources": [
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Video: 2020 Altima SR, the plugs",
     "https://www.youtube.com/watch?v=Vnq0ivAemcQ&t=375s"
    ],
    [
     "Nissan owner’s manual, yellow air bag plugs, page 82",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=82"
    ],
    [
     "Put the old radio back",
     "#restore"
    ]
   ]
  },
  "mount": {
   "title": "Put the new screen together",
   "lines": [
    {
     "do": "Measure the space behind the dash.",
     "how": "Compare the space with the box, plugs and cable bends. Check the clearance Joying calls for.",
     "confirm": "space behind the opening"
    },
    {
     "do": "Check the CAN switch for your kit.",
     "how": "With power off, use the position Joying specifies for your decoder. Stop if the switch or label differs.",
     "confirm": "the white switch on your box"
    },
    {
     "do": "Check the flat cable at the radio box.",
     "how": "Follow Joying’s locking steps if the cable is loose. Guide its free end through the middle slot in the frame."
    },
    {
     "do": "Secure the radio box to its support.",
     "how": "Use the bracket and screws Joying specifies. Keep the fan clear and the box supported independently of the cable.",
     "confirm": "what holds the radio box"
    },
    {
     "do": "Seat the screen on its frame.",
     "how": "Connect the flat cable with power off. Hold the edges and engage the hooks as Joying shows."
    }
   ],
   "tip": "Keep protective films in place during the unpowered trial unless Joying says to remove them. Clear any fan covering before power-up.",
   "tools": [
    {
     "name": "Ruler",
     "why": "Shows if the box and its plugs fit in the hole.",
     "lesson": "",
     "when": "Before you put anything together · Open dash"
    },
    {
     "name": "Clean towel",
     "why": "Keeps the glass free of scratches.",
     "lesson": "tool-safegear",
     "when": "Before you start · On a table"
    },
    {
     "name": "Small Phillips screwdriver",
     "why": "Fits only the fasteners Joying specifies.",
     "lesson": "tool-bits",
     "when": "Before you start · On a table"
    },
    {
     "name": "Wooden toothpick",
     "why": "Use only if Joying’s instructions call for this tool.",
     "lesson": "",
     "when": "Before the frame goes on · Front of the radio box"
    }
   ],
   "decision": [
    "The box has its own support, the fan is clear and the screen is securely seated.",
    "The box has no support, the cable takes any load or a hook does not engage.",
    "Stop. Compare the parts with Joying’s instructions before moving on.",
    "kit"
   ],
   "sources": [
    [
     "Joying video: this screen kit for another car",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=58s"
    ],
    [
     "Owner video: the page about the white switch",
     "https://www.youtube.com/watch?v=4Is4BfWETpU&t=500s"
    ],
    [
     "Short video: why the bracket matters",
     "https://www.youtube.com/watch?v=nBI8WAC4XuI"
    ],
    [
     "Joying picture of the fan",
     "https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%289%29.jpg"
    ]
   ]
  },
  "trial": {
   "title": "Try it in the dash",
   "lines": [
    {
     "do": "Hold the new screen in the opening.",
     "how": "Guide the box in first as Joying shows. Support both parts during the trial without fitting bolts."
    },
    {
     "do": "Check the view from your seat.",
     "how": "See the road, gauges and PASS AIR BAG indicator. Reach the hazard switch, vents and climate controls."
    },
    {
     "do": "Look behind the screen with a light.",
     "how": "Use Joying’s clearance instructions. Make sure the fan, connectors and cables have room.",
     "confirm": "space above the radio box"
    },
    {
     "do": "Adjust the screen only as Joying allows.",
     "how": "Use the approved clip positions. Stop if the screen still hides an indicator, blocks a control or limits your view."
    },
    {
     "do": "Remove and support the assembly.",
     "how": "Rest it on a padded support with the sockets accessible. Keep weight off the glass and flat cable."
    }
   ],
   "tip": "Take an eye-height photo showing the screen, passenger air bag indicator and hazard switch.",
   "tools": [
    {
     "name": "Flashlight",
     "why": "Shows the space behind the screen.",
     "lesson": "",
     "when": "While you hold it · Behind the screen"
    },
    {
     "name": "Phone",
     "why": "Photo from your eye height, and one for Joying.",
     "lesson": "",
     "when": "While you hold it · Driver’s seat"
    },
    {
     "name": "Small Phillips screwdriver",
     "why": "Moves the clips. Snug is enough for these tiny screws.",
     "lesson": "tool-bits",
     "when": "Only if something is hidden · Back of the screen"
    }
   ],
   "decision": [
    "You can see the road and indicators, use every control, and the receiver has room.",
    "The screen blocks a sight line or control, or the box touches something.",
    "Stop. Show Joying the eye-height and clearance photos before changing the mount.",
    "mount"
   ],
   "sources": [
    [
     "Short video: 13.3-inch screen in a 2020 Altima",
     "https://www.youtube.com/watch?v=tO8WDwSYiLU"
    ],
    [
     "Owner video: moving the clips on the screen",
     "https://www.youtube.com/watch?v=E4YGQvANS08&t=473s"
    ],
    [
     "Video: 2023 Altima, slim radio box",
     "https://www.youtube.com/watch?v=3qdXucwe3QU"
    ],
    [
     "Joying drawing with sizes",
     "https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%2819%29.jpg"
    ],
    [
     "Nissan owner’s manual, dash, page 16",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=16"
    ]
   ]
  },
  "main": {
   "title": "Plug in the harness",
   "lines": [
    {
     "do": "Take the harness for the 8-inch radio.",
     "how": "Use only the one Joying said yes to. The battery is still off."
    },
    {
     "do": "Match the factory plugs to the harness.",
     "how": "Use Joying’s diagram to check each plug and its keyed mate. Stop if a match is unclear or needs force."
    },
    {
     "do": "Check the factory camera connection.",
     "how": "Confirm the camera voltage and receiver input with Joying before connecting. Use only the identified lead.",
     "confirm": "camera voltage, lead and input"
    },
    {
     "do": "Plug the harness into the radio box.",
     "how": "Use the power socket identified in Joying’s diagram. Leave the decoder connected as supplied."
    },
    {
     "do": "Photograph the label on that small box.",
     "how": "Use the label to match the decoder profile Joying gave you. If anything differs, leave the battery off."
    }
   ],
   "tools": [
    {
     "name": "Harness for the 8-inch radio",
     "why": "Joins the car to the radio box without cutting.",
     "lesson": "computer",
     "when": "Before the battery goes back on · In front of the dash"
    },
    {
     "name": "Your photos of the old plugs",
     "why": "Show which plug is which.",
     "lesson": "plugs",
     "when": "Before you plug in · On your phone"
    },
    {
     "name": "Harness and camera specifications",
     "why": "Match the plug labels and check the camera supply. Do not guess a voltage.",
     "lesson": "computer",
     "when": "Before you plug in · On your phone"
    }
   ],
   "decision": [
    "The confirmed harness and camera connections match the kit diagram, and all plugs seat without force.",
    "A plug needs force, or a connector or camera voltage is unclear.",
    "Leave the battery off. Send Joying photos and get the correct diagram.",
    "computer"
   ],
   "sources": [
    [
     "Joying video: back of the 13.3-inch radio box",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=72s"
    ],
    [
     "Joying picture of the sockets",
     "https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%2810%29.jpg"
    ],
    [
     "Video: 2019 Altima, new screen",
     "https://www.youtube.com/watch?v=6aU-nLMSpKc"
    ],
    [
     "Video: two harnesses, one blown fuse",
     "https://www.youtube.com/watch?v=MutjcZTvV44&t=469s"
    ],
    [
     "Joying screen page",
     "https://www.joyingauto.com/13-3-inch-qualcomm-android-car-radio-with-coaxial-output-and-96khz-24bit-audio.html"
    ]
   ]
  },
  "antenna": {
   "title": "Connect the antennas",
   "lines": [
    {
     "do": "Click the adapter onto the gray plug.",
     "how": "The gray plug from the car is for AM and FM radio. It must slide in fully and click."
    },
    {
     "do": "Push the adapter into Radio ANT.",
     "how": "That is the big round socket on the back of the radio box.",
     "confirm": "socket names on your box"
    },
    {
     "do": "Join the thin blue wire.",
     "how": "It goes to the harness wire for the antenna, or you only hear strong stations. If you are unsure, tape it and ask Joying.",
     "confirm": "partner of the blue wire"
    },
    {
     "do": "Screw on the GPS and Wi-Fi leads.",
     "how": "Match the names on the gold sockets. Turn them with your fingers only, never with a tool."
    },
    {
     "do": "Lay the GPS piece flat behind the screen.",
     "how": "The magnet side goes down, under the place of the cover. Keep every wire away from the windshield pillars."
    }
   ],
   "tip": "Put tape over the pink plug, and over a blue one if you have it, because the new screen uses neither.",
   "tools": [
    {
     "name": "Gray antenna adapter",
     "why": "Joins the car’s antenna plug to the radio box.",
     "lesson": "computer",
     "when": "While the dash is open · Gray car plug"
    },
    {
     "name": "GPS and Wi-Fi leads",
     "why": "Come with the kit and screw on by hand.",
     "lesson": "layout",
     "when": "While the dash is open · Gold sockets"
    },
    {
     "name": "Painter’s tape",
     "why": "Covers the plugs that stay unused.",
     "lesson": "",
     "when": "While the dash is open · Pink car plug"
    }
   ],
   "decision": [
    "The gray plug clicked in and every small lead has its own named socket.",
    "The gray plug stops halfway or sits crooked.",
    "Do not force it. Metra makes the 40-NI13 adapter for this car.",
    "usb"
   ],
   "sources": [
    [
     "Metra 40-NI13 antenna adapter",
     "https://www.metraonline.com/part/40-NI13"
    ],
    [
     "Metra parts for the 2025 Altima",
     "https://www.metraonline.com/vehicle-fit-guide/2025/Nissan/Altima"
    ],
    [
     "Joying video: back of the 13.3-inch radio box",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=72s"
    ],
    [
     "Video: 2024 Altima, new screen",
     "https://www.youtube.com/watch?v=UUFV5qJxlFI"
    ],
    [
     "Nissan owner’s manual, antenna in the rear window, page 262",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=262"
    ]
   ]
  },
  "usb": {
   "title": "Bring USB to your phone",
   "lines": [
    {
     "do": "Check the front USB adapter.",
     "how": "Connect it only if both ends match. Test the front ports separately.",
     "confirm": "adapter is in your kit"
    },
    {
     "do": "Skip this route without an extension.",
     "how": "If you have a compatible USB lead, use only a clear path to the glove box. Never force it.",
     "confirm": "compatible lead and clear route"
    },
    {
     "do": "Find the MIC socket.",
     "how": "Confirm the microphone mount and cable route before connecting it. Keep the gauges and air bag areas clear."
    },
    {
     "do": "Tape bare wire ends and tidy the cables.",
     "how": "Nothing may touch the pedals, the shifter, the steering column or the fan. Tie nothing to a yellow or orange plug."
    },
    {
     "do": "Support the screen and receiver.",
     "how": "Keep both secure before restoring power. Leave the shifter clear and keep weight off the flat cable."
    }
   ],
   "tip": "The extension shown is optional. Joying does not include one. Test both front ports separately.",
   "tools": [
    {
     "name": "USB extension, optional",
     "why": "Joying says no extension is included. Use a compatible data lead only if needed.",
     "lesson": "layout",
     "when": "While the dash is open · Back of the radio box"
    },
    {
     "name": "Front USB adapter, if supplied",
     "why": "For the two front ports. Joying is not sure that both will work.",
     "lesson": "computer",
     "when": "While the dash is open · Black car plug"
    },
    {
     "name": "Bendy pick-up tool",
     "why": "Pulls a cable end down to the glove box.",
     "lesson": "",
     "when": "While the dash is open · Glove box"
    }
   ],
   "decision": [
    "Any USB leads are secure and clear of moving parts.",
    "An adapter does not fit or the route is blocked.",
    "Skip the optional connection. Secure unused leads and check wireless phone pairing.",
    "function"
   ],
   "sources": [
    [
     "Joying video: back of the 13.3-inch radio box",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=72s"
    ],
    [
     "Video: 2024 Altima, new screen",
     "https://www.youtube.com/watch?v=UUFV5qJxlFI"
    ],
    [
     "Nissan owner’s manual, front USB ports, page 167",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=167"
    ],
    [
     "Nissan owner’s manual, knee air bags and yellow plugs, page 82",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=82"
    ]
   ]
  },
  "avm": {
   "title": "Open the dash again",
   "lines": [
    {
     "do": "Do the battery steps again.",
     "how": "Both waits of 3 minutes count here too. Then lay towels over the shifter and the console."
    },
    {
     "do": "Remove the cover as verified.",
     "how": "Use the removal steps you confirmed when fitting your screen. Stop if the cover differs."
    },
    {
     "do": "Support the screen and receiver.",
     "how": "Use the verified fasteners for your frame. Keep both parts supported and leave the plugs in."
    },
    {
     "do": "Match the harness to AVM360.",
     "how": "With the battery isolated, check the port label and kit diagram before plugging in. Leave AR empty."
    },
    {
     "do": "Identify the factory camera feed.",
     "how": "Use Joying’s Altima harness diagram. Leave plugs alone until it shows what to disconnect for AVM."
    }
   ],
   "tip": "To restore the factory view, follow the battery steps and Joying’s harness diagram to disconnect AVM and restore the factory feed. Secure the receiver and test Normal reverse while parked.",
   "tools": [
    {
     "name": "Hooked trim tool",
     "why": "Use only where your verified cover procedure calls for it.",
     "lesson": "tool-bits",
     "when": "After the battery steps · Behind the screen"
    },
    {
     "name": "10 mm socket, ratchet, short extension",
     "why": "For fasteners confirmed for your own frame.",
     "lesson": "tool-socket",
     "when": "After the cover is off · Beside the screen"
    },
    {
     "name": "Two thick towels",
     "why": "Protect the shifter and the glass.",
     "lesson": "tool-safegear",
     "when": "Before you lift anything · Shifter and console"
    }
   ],
   "decision": [
    "The labels and connector match the wiring diagram supplied for your kit.",
    "A connector or the factory camera feed is unclear.",
    "Stop. Ask Joying to identify it on your harness before you disconnect or connect anything.",
    "kit"
   ],
   "sources": [
    [
     "Joying video: the white plug goes into AVM360",
     "https://www.youtube.com/watch?v=lUZdvCqmFVs&t=205s"
    ],
    [
     "Joying video: AVM360 and AR side by side",
     "https://www.youtube.com/watch?v=T6Ne7qwae4A&t=209s"
    ],
    [
     "Joying picture of the back of the box",
     "https://www.joyingauto.com/media/wysiwyg/Joying/website/JY-UTS23N12/13.3Inch%20Qualcomm%20Android%20Car%20Radio%20with%20Coaxial%20Output%20and%2096kHz%2024Bit%20Audio%20%2810%29.jpg"
    ],
    [
     "The battery steps",
     "#off"
    ]
   ]
  },
  "label": {
   "title": "Name every camera cable",
   "lines": [
    {
     "do": "Read the word on each camera lead.",
     "how": "The harness ends in four short leads: FRONT, REAR, LEFT and RIGHT. Go by the word, not by the color.",
     "confirm": "words on your leads"
    },
    {
     "do": "Tape the same word on each long cable.",
     "how": "Write it on both ends. Left is the driver’s side, also when you stand in front of the car."
    },
    {
     "do": "Check every loose wire.",
     "how": "Use Joying’s wiring diagram. Isolate each confirmed unused lead on its own. Stop at any unidentified lead."
    },
    {
     "do": "Match the documented plugs.",
     "how": "Join matching labels and align any key or arrow. Stop if the fit or label is unclear."
    },
    {
     "do": "Secure the screen for the test.",
     "how": "Keep cables clear of all controls. Set the cameras on a towel on the passenger seat."
    }
   ],
   "tip": "Make sure the labels on your kit agree with Joying’s wiring diagram before using power.",
   "tools": [
    {
     "name": "Painter’s tape and marker",
     "why": "A name flag on both ends of each long cable.",
     "lesson": "tool-safegear",
     "when": "Before you join anything · On the towel"
    },
    {
     "name": "Electrical tape",
     "why": "Insulates individual leads Joying identifies as unused.",
     "lesson": "tool-measurekit",
     "when": "Before the battery goes back on · At each plug"
    },
    {
     "name": "Soft towel",
     "why": "Keeps the lenses free of scratches.",
     "lesson": "tool-safegear",
     "when": "Before the test · Passenger seat"
    }
   ],
   "decision": [
    "Each plug matches the kit diagram and all leads are secured.",
    "A plug does not fit, or a loose lead has no documented purpose.",
    "Stop and check the diagram with Joying. Never force a plug or guess a wire.",
    "avm"
   ],
   "sources": [
    [
     "Joying video: the four leads and their words",
     "https://www.youtube.com/watch?v=lUZdvCqmFVs&t=26s"
    ],
    [
     "Owner video: arrows on the round plugs",
     "https://www.youtube.com/watch?v=G_rNLx5hCTI&t=206s"
    ],
    [
     "Joying camera page",
     "https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html"
    ]
   ]
  },
  "reconnect": {
   "title": "Reconnect the battery",
   "lines": [
    {
     "do": "Check the setup before restoring power.",
     "how": "Support the screen and receiver. Check the required plugs and clear loose tools and bare wires."
    },
    {
     "do": "Put on safety glasses.",
     "how": "Take the cover off the minus clamp. Push the clamp fully down onto its post, with the sensor clear."
    },
    {
     "do": "Tighten the same nut with the 10 mm socket.",
     "how": "Nissan’s sheets say 5 N·m, which is only a light pull. The clamp must not turn by hand."
    },
    {
     "do": "Close the hood.",
     "how": "Sit in the driver’s seat and turn the ignition on, engine off. Let the screen start and look for new warning lights."
    },
    {
     "do": "Try one touch on the driver’s window, the switch marked A.",
     "how": "If it will not close by itself, open it past halfway, hold the switch up until it shuts, and keep holding for more than three seconds. Then check the other windows."
    }
   ],
   "tip": "If your car has a moonroof, try its one touch too, because it can forget it the same way.",
   "tools": [
    {
     "name": "Safety glasses",
     "why": "Wear them the whole time you work at the battery.",
     "lesson": "tool-safegear",
     "when": "Before battery work · At the battery"
    },
    {
     "name": "10 mm socket",
     "why": "Goes on the same nut you loosened.",
     "lesson": "tool-socket",
     "when": "With the clamp down on its post · Minus clamp nut"
    },
    {
     "name": "Small torque wrench",
     "why": "Set it to 44 inch-pounds, which is 5 N·m.",
     "lesson": "tool-torque",
     "when": "For the last turns · Minus clamp nut"
    },
    {
     "name": "Your plug photos",
     "why": "Compare the plugs before power goes back on.",
     "lesson": "plugs",
     "when": "Before you start · Every plug you moved"
    }
   ],
   "decision": [
    "The clamp does not turn by hand, the screen starts, and no new warning light stays on.",
    "Heat, smoke, a burning smell, sparks or a new warning light.",
    "Switch off if it is safe. For smoke or fire, move away and call for help.",
    "fault"
   ],
   "sources": [
    [
     "Nissan nut and window check, page 20",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=20"
    ],
    [
     "Nissan recall bulletin, clamp nut, page 6",
     "https://static.nhtsa.gov/odi/rcl/2026/RCRIT-26V526-7989.pdf#page=6"
    ],
    [
     "Nissan owner’s manual, window reset, page 179",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=179"
    ],
    [
     "Nissan owner’s manual, moonroof reset, page 180",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=180"
    ],
    [
     "Nissan owner’s manual, hood, page 211",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=211"
    ]
   ]
  },
  "function": {
   "title": "Test sound and Reverse",
   "lines": [
    {
     "do": "Check the air bag lights first.",
     "how": "The air bag warning in the gauges should go out after about 7 seconds. The passenger OFF indicator stays lit with the seat empty.",
     "confirm": "place of the air bag sign"
    },
    {
     "do": "Answer the questions on the new screen.",
     "how": "Use the Nissan profile Joying specifies for your decoder. Select Normal reverse with the factory camera.",
     "confirm": "the exact car choices"
    },
    {
     "do": "Go through your list.",
     "how": "Test the radio, every speaker, the wheel buttons, a call and your phone. Listen for the chime and the turn signal."
    },
    {
     "do": "Test Reverse twice, once with music on.",
     "how": "Parking brake on, wheels chocked, trunk shut and nobody behind. Hold the foot brake and shift to R. The picture must appear by itself."
    },
    {
     "do": "Do not drive without a backup picture.",
     "how": "If the picture is missing, late or unclear, keep the car parked. Stop if the air bag warning stays on.",
     "stop": true,
     "confirm": "menu names on your screen"
    }
   ],
   "tip": "After you switch off and open your door, the screen must go dark, or it drains the battery.",
   "tools": [
    {
     "name": "Your list from before",
     "why": "Compare every sound and button.",
     "lesson": "baseline",
     "when": "Before the dash is closed · Driver’s seat"
    },
    {
     "name": "Photo of the small box’s label",
     "why": "The name to pick in the car list.",
     "lesson": "main",
     "when": "At the first start · On your phone"
    },
    {
     "name": "Two wheel chocks",
     "why": "Keep the car still in R.",
     "lesson": "tool-safegear",
     "when": "Before the Reverse test · At one wheel"
    }
   ],
   "decision": [
    "Sound, buttons and phone work. The factory rear picture appears by itself and stays clear.",
    "Reverse video fails, an air bag warning stays on or a baseline function is missing.",
    "Keep the car parked. Check the settings, then use the battery steps before touching the plugs.",
    "fault"
   ],
   "sources": [
    [
     "Owner video: first start, page by page",
     "https://www.youtube.com/watch?v=4Is4BfWETpU&t=496s"
    ],
    [
     "Joying video: choosing the car",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=224s"
    ],
    [
     "Joying video: the camera setting",
     "https://www.youtube.com/watch?v=lUZdvCqmFVs&t=283s"
    ],
    [
     "Nissan owner’s manual, air bag light, page 98",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=98"
    ],
    [
     "Nissan owner’s manual, passenger air bag light, page 75",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=75"
    ],
    [
     "Nissan owner’s manual, power after switching off, page 280",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=280"
    ]
   ]
  },
  "activation": {
   "title": "Switch on the camera app",
   "lines": [
    {
     "do": "Reconnect the battery.",
     "how": "Turn the ignition on, engine off. Then connect the screen to Wi-Fi or to your phone’s hotspot."
    },
    {
     "do": "Set up the new rear view.",
     "how": "Use AVM 360 and AHD 1080P25. Confirm the power option with Joying for your kit."
    },
    {
     "do": "Open Bird View.",
     "how": "Look for four live feeds and an activation prompt. If you see a blank feed, check with Joying."
    },
    {
     "do": "Make the square code for Joying.",
     "how": "Tap the gear, then System Settings, then Scan code activation. Confirm, and take a photo of the code.",
     "confirm": "menu names on your screen"
    },
    {
     "do": "Send the code to Joying.",
     "how": "Ask for activation and the setup code. Wait for their reply before testing the unlocked features."
    }
   ],
   "tip": "Compare the selected pattern with the mats before unfolding them. If Joying has not confirmed the layout yet, send them a photo of the setup menu.",
   "tools": [
    {
     "name": "Phone",
     "why": "Makes the hotspot and the photo of the code.",
     "lesson": "",
     "when": "With the ignition on · Driver’s seat"
    },
    {
     "name": "10 mm socket",
     "why": "Puts the minus clamp back on.",
     "lesson": "reconnect",
     "when": "Before the test · At the battery"
    }
   ],
   "decision": [
    "The pictures show, and the red words go away after Joying’s answer.",
    "No code appears, or the red words stay after a restart.",
    "Check the Wi-Fi and send a new photo. Joying’s video shows from 1:08 how to start over.",
    "fault"
   ],
   "sources": [
    [
     "Joying video: the camera setting",
     "https://www.youtube.com/watch?v=lUZdvCqmFVs&t=283s"
    ],
    [
     "Joying video: the square code",
     "https://www.youtube.com/watch?v=ip5CSs6SEFA&t=7s"
    ],
    [
     "Joying video: starting over with a new code",
     "https://www.youtube.com/watch?v=ip5CSs6SEFA&t=68s"
    ],
    [
     "Reconnect the battery",
     "#reconnect"
    ]
   ]
  },
  "lens": {
   "title": "Check all four pictures",
   "lines": [
    {
     "do": "Open the page with four small pictures.",
     "how": "In Bird View tap the gear, then DVR. The car stays in P with the parking brake on.",
     "confirm": "menu names on your screen"
    },
    {
     "do": "Cover one lens after the other.",
     "how": "Only the picture with that name may go dark. Do front, rear, left and right."
    },
    {
     "do": "Recheck the cable labels.",
     "how": "If pictures are mixed up, follow the battery steps. Match the plugs to Joying’s diagram, then retest."
    },
    {
     "do": "Turn a picture that is back to front.",
     "how": "Hold big letters before the front, left and right lens. If they read backward, tap the gear, Image Adjustment and Mirror."
    },
    {
     "do": "Watch each picture for dropouts.",
     "how": "If one flickers, switch off and follow the battery steps before touching the plugs."
    }
   ],
   "tip": "Stop the test if accessory power shuts off or the battery runs low.",
   "tools": [
    {
     "name": "Page with big letters",
     "why": "Shows if a picture is back to front.",
     "lesson": "",
     "when": "During the picture test · Before each lens"
    },
    {
     "name": "Soft towel",
     "why": "The cameras lie on it, never on bare plastic.",
     "lesson": "tool-safegear",
     "when": "Before the picture test · Passenger seat"
    }
   ],
   "decision": [
    "Four steady pictures, each with the right name.",
    "One picture is missing, flickers or shows stripes.",
    "Check the documented camera mode. Follow the battery steps before touching plugs, and ask Joying about any fault that remains.",
    "label"
   ],
   "sources": [
    [
     "Joying video: four pictures and the Mirror switch",
     "https://www.youtube.com/watch?v=lUZdvCqmFVs&t=390s"
    ],
    [
     "Joying video: what a wrong setting looks like",
     "https://www.youtube.com/watch?v=T6Ne7qwae4A&t=155s"
    ],
    [
     "Owner video: test every camera before you fit it",
     "https://www.youtube.com/watch?v=G_rNLx5hCTI&t=330s"
    ],
    [
     "Nissan owner’s manual, automatic switch-off, page 279",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=279"
    ]
   ]
  },
  "reverse": {
   "title": "Test Reverse with the new camera",
   "lines": [
    {
     "do": "Make sure the car cannot roll.",
     "how": "Level ground, parking brake on, both chocks at one wheel. Trunk closed, nobody behind the car, engine off."
    },
    {
     "do": "Hold the brake and shift to R.",
     "how": "The new rear feed must come up by itself. In this test it shows what the loose camera sees."
    },
    {
     "do": "Have a helper cover the rear lens.",
     "how": "Keep the foot brake down. Only the new rear feed should go dark."
    },
    {
     "do": "Go back to P and test it again.",
     "how": "Try it with music and a map on. Then switch the car off and on and do it once more."
    },
    {
     "do": "Check that Reverse works every time.",
     "how": "Keep the car parked if the feed fails. Ask Joying to confirm the trigger and how to restore the factory view.",
     "stop": true
    }
   ],
   "tip": "If you cannot check the loose lens without moving from the driver’s position, use a helper. Keep the car parked if the automatic rear feed fails.",
   "tools": [
    {
     "name": "Two wheel chocks",
     "why": "Keep the car still while you shift to R.",
     "lesson": "tool-safegear",
     "when": "Before the Reverse test · At one wheel"
    }
   ],
   "decision": [
    "The new rear picture comes up every time and goes away after R.",
    "The screen stays as it was, or it is black with only lines on it.",
    "Stay parked. Check AVM 360 and the rear input. If automatic switching fails, verify the trigger with Joying before any wiring work.",
    "activation"
   ],
   "sources": [
    [
     "Joying video: Reverse comes up by itself",
     "https://www.youtube.com/watch?v=lUZdvCqmFVs&t=426s"
    ],
    [
     "Joying video: the same test in a car",
     "https://www.youtube.com/watch?v=T6Ne7qwae4A&t=127s"
    ],
    [
     "Nissan recall sheet: the parked Reverse test, page 3",
     "https://static.nhtsa.gov/odi/rcl/2023/RCRIT-23V628-7506.pdf#page=3"
    ],
    [
     "Nissan owner’s manual, ignition on without the engine, page 278",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=278"
    ]
   ]
  },
  "length": {
   "title": "Try the spots, then measure",
   "lines": [
    {
     "do": "Check proposed mount areas.",
     "how": "With the car parked, use only temporary spots Joying approves. Keep the badge and sensors clear."
    },
    {
     "do": "Check each camera’s view.",
     "how": "Look for mostly ground and a thin edge of the car. Remove temporary cameras after the test."
    },
    {
     "do": "Plan the cable lengths.",
     "how": "Get the routes approved first. Use string to estimate each run without opening trim."
    },
    {
     "do": "Compare each cable length.",
     "how": "Allow slack for approved moving joints and connectors. Ask Joying for a longer lead if needed."
    },
    {
     "do": "Stop before opening trim.",
     "how": "Confirm the routes and procedures. Do the battery steps before disconnecting the test kit."
    }
   ],
   "tip": "Measure the actual approved paths in your car before deciding whether you need longer cables.",
   "tools": [
    {
     "name": "String and 25-foot tape",
     "why": "Estimate the length once the cable path is approved.",
     "lesson": "tool-measurekit",
     "when": "Before you open any trim · Around the car"
    },
    {
     "name": "Painter’s tape",
     "why": "Mark an approved temporary test position.",
     "lesson": "tool-measurekit",
     "when": "Before you measure · At all four spots"
    }
   ],
   "decision": [
    "Each planned mount and route is documented, and the cables reach with slack.",
    "A cable is short, or a picture shows mostly car or sky.",
    "Review the approved mount angle. Ask Joying for a compatible longer cable if needed.",
    "label"
   ],
   "sources": [
    [
     "Installer video: where to aim the cameras",
     "https://www.youtube.com/watch?v=DHkEbAftQy8&t=804s"
    ],
    [
     "Nissan owner’s manual, size of the car, page 528",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=528"
    ],
    [
     "Nissan wire rules: replace, never join, page 3",
     "https://static.nhtsa.gov/odi/tsbs/2023/MC-10237564-0001.pdf#page=3"
    ],
    [
     "Nissan owner’s manual, trunk buttons, page 212",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=212"
    ],
    [
     "The battery steps",
     "#off"
    ],
    [
     "Nissan sheet: front seats back before the battery goes off, page 5",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/S/1XS39.PDF#page=5"
    ],
    [
     "Nissan owner’s manual, air bags along the roof, page 80",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=80"
    ]
   ]
  },
  "front": {
   "title": "Front camera, not at the badge",
   "lines": [
    {
     "do": "Put nothing on or beside the front badge.",
     "how": "The sensor for the automatic brakes sits behind it. Joying’s videos show a camera there, but on other cars."
    },
    {
     "do": "Identify the plate holder area.",
     "how": "Keep the plate and front sensor clear. Ask Joying to approve the exact mounting point."
    },
    {
     "do": "Check the clearance from outside.",
     "how": "Leave the grille and cover in place until Joying confirms the mount and route."
    },
    {
     "do": "Confirm the front cable entry.",
     "how": "Ask for an approved opening and seal for this kit on the 2025 Altima. Leave existing grommets alone."
    },
    {
     "do": "Drill nothing until the mount is confirmed.",
     "how": "Leave the bumper and covers in place. Get help if Joying cannot confirm the mount or route.",
     "stop": true
    }
   ],
   "hold": "Joying still has to say where the front camera goes on this car and how its cable gets in.",
   "tip": "Confirm the front mount and entry with Joying. Keep the badge, sensors and cooling openings clear.",
   "tools": [
    {
     "name": "Flashlight",
     "why": "Inspect the visible area with trim intact.",
     "lesson": "",
     "when": "With the cover off · Behind the grille"
    },
    {
     "name": "25-foot tape",
     "why": "Record clearances for the proposed mount.",
     "lesson": "tool-measurekit",
     "when": "Before you ask Joying · Below the badge"
    }
   ],
   "decision": [
    "The exact mount and cable entry are documented for this car and kit.",
    "The mount or entry is still unclear, or a camera would obstruct a sensor.",
    "Leave the car intact and ask for a confirmed mount and route.",
    "rear"
   ],
   "sources": [
    [
     "Nissan owner’s manual, keep the front sensor free, page 387",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=387"
    ],
    [
     "Nissan owner’s manual, front plate holder, page 533",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=533"
    ]
   ]
  },
  "rear": {
   "title": "Rear camera and its cable",
   "lines": [
    {
     "do": "Check the trunk lid lining.",
     "how": "Keep the emergency release clear. Verify the clip locations before removing the lining.",
     "confirm": "clips and release handle"
    },
    {
     "do": "Find an approved cable entry.",
     "how": "Check the plug against the opening and seal. Leave both plate lights intact. Never notch a lamp or enlarge a hole.",
     "confirm": "entry point and matching seal"
    },
    {
     "do": "Check the hinge clearance.",
     "how": "Use the verified route. Stop if a cable pulls, rubs or pinches anywhere in the lid’s travel."
    },
    {
     "do": "Check the area behind the lining.",
     "how": "Keep clear of hinges and sharp edges. Open trim only with the verified route and removal steps."
    },
    {
     "do": "Check the rear cabin passage.",
     "how": "Leave seat belts, airbag wiring and latches clear. Confirm the service steps before removing a seat."
    }
   ],
   "tip": "Keep the plate, lamps and trunk release clear. Keep mounts and cables away from the rear bumper sensors.",
   "tools": [
    {
     "name": "Forked trim tool and small flat screwdriver",
     "why": "Use the trim tool only on confirmed retainers.",
     "lesson": "tool-bits",
     "when": "After the battery steps · Trunk lid"
    },
    {
     "name": "Cable ties and cloth tape",
     "why": "Secure the cable at verified points without restricting the hinge.",
     "lesson": "tool-measurekit",
     "when": "After the cable is through · Lid and hinge arm"
    },
    {
     "name": "Bendy pull strip",
     "why": "Only for a clear, inspected passage. Never pull on a plug.",
     "lesson": "tool-measurekit",
     "when": "While you lead the cable · Lid and back seat"
    },
    {
     "name": "Bag with a label",
     "why": "Keep each fastener with the trim it came from.",
     "lesson": "tool-safegear",
     "when": "While you take the lining off · Trunk"
    }
   ],
   "decision": [
    "The cable stays clear and slack throughout lid travel. The release and lights work.",
    "A plug will not fit, a seal lifts or a cable snags.",
    "Stop. Leave the lamp and opening intact. Get the correct route and seal for your parts.",
    "length"
   ],
   "sources": [
    [
     "2025 Altima manual · rear bumper sensors",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=374"
    ],
    [
     "Nissan sheet: the trunk lid lining, page 2",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/A/1WA7.PDF#page=2"
    ],
    [
     "Nissan owner’s manual, folding the back seat, page 27",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=27"
    ],
    [
     "Nissan owner’s manual, trunk shut without power, page 26",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=26"
    ],
    [
     "Nissan owner’s manual, side air bags in the back seat, page 80",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=80"
    ]
   ],
   "hold": "Area only. Verify cable entry and route before opening trim."
  },
  "door": {
   "title": "Door panel, round cameras only",
   "lines": [
    {
     "do": "Identify which side cameras you have.",
     "how": "Ask Joying whether your exact kit needs door access. Keep both panels closed until confirmed."
    },
    {
     "do": "Get the 2025 door procedure.",
     "how": "Confirm the retainers and removal sequence for this trim before lifting any cover."
    },
    {
     "do": "Find how the panel is supported.",
     "how": "Use Nissan’s procedure and plan where you will support the panel before it comes free."
    },
    {
     "do": "Verify the door connections.",
     "how": "Follow Nissan’s cable and plug instructions. Keep the panel supported and leave restraint wiring alone."
    },
    {
     "do": "Confirm the trim before continuing.",
     "how": "Leave every yellow or orange plug alone. Keep the moisture barrier intact. Stop if the route is unclear."
    }
   ],
   "tip": "A round camera and a stick-on camera may use different mounts or cable paths. Verify both for the kit in hand.",
   "tools": [
    {
     "name": "Phone",
     "why": "Record the door and trim before any verified work.",
     "lesson": "",
     "when": "Before you unhook anything · Back of the panel"
    }
   ],
   "decision": [
    "The kit instructions and Nissan’s 2025 door procedure agree on access and clearances.",
    "The panel, wiring or route differs from the instructions.",
    "Leave the door intact and confirm the procedure before you continue.",
    "tool-bits"
   ],
   "sources": [
    [
     "Photo guide: door panel of the 2019 to 2024 Altima",
     "https://www.paulstravelpictures.com/2019-2024-Nissan-Altima-Interior-Door-Panel-Removal-Guide/"
    ],
    [
     "Video: door panel and mirror of a 2022 Altima",
     "https://www.youtube.com/watch?v=pWDfPIo2hsE&t=8s"
    ],
    [
     "Nissan owner’s manual, sensor in the door, page 72",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=72"
    ],
    [
     "Nissan owner’s manual, yellow air bag plugs, page 82",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=82"
    ]
   ]
  },
  "boot": {
   "title": "From the door to the dash",
   "lines": [
    {
     "do": "Identify the door sill area.",
     "how": "Keep the sill trim and seals in place until you confirm the path and Nissan’s removal steps."
    },
    {
     "do": "Check around the pedals.",
     "how": "Any approved route must stay clear of the pedals, steering and footwell airbag."
    },
    {
     "do": "Check the center console area.",
     "how": "Confirm how cables can reach the receiver without blocking controls or getting trapped."
    },
    {
     "do": "Confirm a rear cable path.",
     "how": "Use a verified route for the 2025 Altima. Keep clear of restraint wiring, seat belts and latches."
    },
    {
     "do": "Never cut the door boot.",
     "how": "Keep seals and sheet metal intact. Get the approved route before feeding a wire.",
     "stop": true
    }
   ],
   "hold": "Joying still has to show how the side camera cables get into this car.",
   "tip": "Leave airbag trim and restraint wiring alone. Have an installer verify any cable path you cannot document.",
   "tools": [
    {
     "name": "Flashlight",
     "why": "Inspect visible clearances with trim in place.",
     "lesson": "",
     "when": "Before you ask Joying · Hinge side of the door"
    }
   ],
   "decision": [
    "The route, entry and clearances are documented for this car and kit.",
    "A path is unverified or passes near restraint parts or moving controls.",
    "Stop before feeding a wire. Ask for a verified route and inspect the clearances first.",
    "length"
   ],
   "sources": [
    [
     "Nissan owner’s manual, knee air bags, page 82",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=82"
    ]
   ]
  },
  "mirror": {
   "title": "Mirror, round cameras only",
   "lines": [
    {
     "do": "Identify the actual side camera mount.",
     "how": "Compare your kit with Joying’s mount drawing and inspect the mirror from outside."
    },
    {
     "do": "Confirm the mirror procedure.",
     "how": "Get Nissan’s 2025 removal steps if your approved mount needs the mirror off."
    },
    {
     "do": "Plan how to support the mirror.",
     "how": "Use Nissan’s procedure and keep the mirror supported before releasing any fasteners."
    },
    {
     "do": "Wait for Joying’s size and template.",
     "how": "Confirm the location and clearance inside your exact mirror before cutting.",
     "stop": true
    },
    {
     "do": "Verify folding clearance.",
     "how": "Use only the documented mount and cable path. Check that the mirror moves freely after fitting."
    }
   ],
   "hold": "Round cameras only: Joying still has to send the hole size and a drawing.",
   "tip": "Confirm the bracket or template and the cable path for both sides before taking the mirror apart.",
   "tools": [
    {
     "name": "Safety glasses",
     "why": "For any cutting specified by an approved mount template.",
     "lesson": "tool-safegear",
     "when": "Before you cut · On the table"
    }
   ],
   "decision": [
    "The mount, cable path and clearances are documented for this mirror.",
    "A template or approved path is missing, or a wire or rib is in the way.",
    "Stop. Get the approved mount and route before any cutting or routing.",
    "tool-holdtools"
   ],
   "sources": [
    [
     "Video: mirror off a 2022 Altima",
     "https://www.youtube.com/watch?v=pWDfPIo2hsE&t=110s"
    ],
    [
     "Video: round cameras in the mirrors of a 2019 to 2022 car",
     "https://www.youtube.com/watch?v=lNq8LOJHAaU&t=94s"
    ],
    [
     "Photo guide: the mirror plug and the yellow plug",
     "https://www.paulstravelpictures.com/2019-2024-Nissan-Altima-Interior-Door-Panel-Removal-Guide/"
    ],
    [
     "Nissan owner’s manual, sensor in the door, page 72",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=72"
    ]
   ]
  },
  "fix": {
   "title": "Tape all four and look",
   "lines": [
    {
     "do": "Connect the labeled plugs.",
     "how": "Follow the battery steps and Joying’s diagram. Use the kit’s specified connector protection."
    },
    {
     "do": "Check the approved test spots.",
     "how": "Keep the plate, lamps, latch, badge and sensors clear. Check mounts with Joying before fitting them."
    },
    {
     "do": "Reconnect the battery and open the four pictures.",
     "how": "Each one should show mostly ground. The left and right pictures should look like twins."
    },
    {
     "do": "Check the camera angles.",
     "how": "Compare the ground line on the left and right feeds. Follow Joying’s aiming guide if one leans."
    },
    {
     "do": "Check all moving parts.",
     "how": "Move doors, mirrors and the trunk through normal travel. Keep wires clear. Never drive on temporary mounts."
    }
   ],
   "tip": "Secure temporary cameras for parked tests only. Refit any door trim before closing a door if Nissan’s procedure calls for it.",
   "tools": [
    {
     "name": "Painter’s tape",
     "why": "Mark an approved test position.",
     "lesson": "tool-measurekit",
     "when": "Before the battery goes back on · At your marks"
    },
    {
     "name": "Cloth tape",
     "why": "Use only if specified for the verified connection.",
     "lesson": "tool-measurekit",
     "when": "After you join a plug · At each camera"
    },
    {
     "name": "Broom",
     "why": "A straight line that shows if a camera leans.",
     "lesson": "",
     "when": "With the pictures on · On the ground"
    }
   ],
   "decision": [
    "Four level pictures, and every cable stays loose when things move.",
    "A picture leans, or shows mostly car or sky.",
    "Move that camera and mark the new spot. The app cannot repair a crooked camera.",
    "length"
   ],
   "sources": [
    [
     "Installer video: aiming the cameras",
     "https://www.youtube.com/watch?v=DHkEbAftQy8&t=804s"
    ],
    [
     "Installer video: common mistakes",
     "https://www.youtube.com/watch?v=jm09B4D0a6I"
    ],
    [
     "Nissan camera sheet: what a rear camera must see, page 24",
     "https://www.nissan-techinfo.com/asistgc_1/diskdocs/1/t/v/1tv17.pdf#page=24"
    ],
    [
     "Reconnect the battery",
     "#reconnect"
    ]
   ]
  },
  "permanent": {
   "title": "Fix the cameras for good",
   "lines": [
    {
     "do": "Match each camera to its mount.",
     "how": "Check the surface and fasteners. Stop if the kit has no instructions for that mount.",
     "confirm": "kit and mounting method"
    },
    {
     "do": "Prepare any adhesive mounts as directed.",
     "how": "Follow the adhesive maker’s cleaning, temperature and curing instructions. Keep the car parked while the adhesive sets.",
     "confirm": "surface and cure time"
    },
    {
     "do": "Check the rear bracket before fastening it.",
     "how": "Use only a mounting point approved for the bracket. Leave the plate, lights, original camera and sensors clear.",
     "confirm": "mounting point and clearance"
    },
    {
     "do": "Protect the cable entry against water.",
     "how": "Use the specified seal. Never cut the plate light or force a wire under its gasket.",
     "confirm": "approved seal and entry point"
    },
    {
     "do": "Check for leaks after the seal cures.",
     "how": "Follow the kit’s leak test. Inspect the inside with dry paper before replacing the lining.",
     "confirm": "test method and cure time"
    }
   ],
   "hold": "Joying still has to send the sheet that shows how each camera is held.",
   "tip": "If no approved mount or sealed entry fits, stop. Leave the car intact and have an installer check the hardware.",
   "tools": [
    {
     "name": "Alcohol wipes",
     "why": "Only if the adhesive maker allows alcohol on that surface.",
     "lesson": "tool-measurekit",
     "when": "Before a camera is fixed · On the paint"
    },
    {
     "name": "Driver for the supplied fasteners",
     "why": "Match the head on the approved bracket.",
     "lesson": "tool-bits",
     "when": "After the clearance check · Rear mount"
    },
    {
     "name": "Specified cable seal",
     "why": "Match it to the approved opening and cable.",
     "lesson": "",
     "when": "Before the leak test · Cable entry"
    },
    {
     "name": "Dry paper towel",
     "why": "Check for dampness inside the lid.",
     "lesson": "",
     "when": "After the seal cures · Trunk lid"
    }
   ],
   "decision": [
    "Every camera holds when you push it lightly, and the paper stays dry.",
    "A camera lifts at one edge, or the paper is wet.",
    "Stop and dry the area. Check the specified mount or seal before repeating the test.",
    "fix"
   ],
   "sources": [
    [
     "2025 Altima manual · keep the rear sensors clear",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=374"
    ],
    [
     "Camera holders",
     "#tool-holdtools"
    ]
   ]
  },
  "close": {
   "title": "Close trunk, doors and dash",
   "lines": [
    {
     "do": "Retest all pictures and Reverse.",
     "how": "Use the parked test. If the new rear view passes, follow the battery steps before closing trim."
    },
    {
     "do": "Restore the trunk lining.",
     "how": "Follow Nissan’s steps. Keep the emergency release clear and test it with the lid open."
    },
    {
     "do": "Restore the seat and floor trim.",
     "how": "Use Nissan’s reassembly steps. Check the backrest, belts and latches work freely before driving."
    },
    {
     "do": "Restore any removed door panels.",
     "how": "Use the 2025 door procedure. Check each handle and lock before closing the door."
    },
    {
     "do": "Close the dash last.",
     "how": "Follow the screen refit steps. Keep wires clear of controls and ensure the screen is secure."
    }
   ],
   "tip": "Use the specified cable support and leave no loose wire or tools behind the trim.",
   "tools": [
    {
     "name": "10 mm socket, ratchet, short extension",
     "why": "For the receiver fasteners where the frame documentation specifies them.",
     "lesson": "tool-socket",
     "when": "After the cables are tied · Dash and doors"
    },
    {
     "name": "Flashlight",
     "why": "Shows a trapped cable before you press.",
     "lesson": "",
     "when": "Before each part closes · Behind the trim"
    }
   ],
   "decision": [
    "Trim sits flush, seats and belts latch, and the doors and trunk work normally.",
    "A panel stands out, a latch sticks or a handle feels loose.",
    "Stop and use Nissan’s reassembly steps to check the fit. Keep the car parked until these checks pass.",
    "door"
   ],
   "sources": [
    [
     "Nissan sheet: the glow handle test, page 6",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/A/1WA7.PDF#page=6"
    ],
    [
     "Nissan recall sheet: the cushion goes back in, page 8",
     "https://static.nhtsa.gov/odi/rcl/2019/RCRIT-19V316-4003.pdf#page=8"
    ],
    [
     "Photo guide: the door panel goes back on",
     "https://www.paulstravelpictures.com/2019-2024-Nissan-Altima-Interior-Door-Panel-Removal-Guide/"
    ],
    [
     "Nissan bulletin: how a lock cable must lie, page 3",
     "https://static.nhtsa.gov/odi/tsbs/2024/MC-11001650-0001.pdf#page=3"
    ],
    [
     "Close the dash",
     "#refit"
    ],
    [
     "Nissan sheet: trim and door seal back in place, page 20",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=20"
    ]
   ]
  },
  "mounted": {
   "title": "Test everything with power on",
   "lines": [
    {
     "do": "Restore power after reassembly.",
     "how": "Check the dash warning lights against the owner’s manual before continuing."
    },
    {
     "do": "Open every door from inside and outside.",
     "how": "Then try the locks, windows, mirrors and the trunk button. If one touch fails on a window, reset it as before."
    },
    {
     "do": "Open the four pictures again.",
     "how": "Each one must be steady, level and show its own side of the car."
    },
    {
     "do": "Check that the box appears on the left.",
     "how": "With the car secured, place a box on the driver’s side behind it. Clear the area before shifting to R."
    },
    {
     "do": "Check for warnings in Park.",
     "how": "Follow the owner’s manual if a warning stays on. Check the mounts and rear view before you move the car."
    }
   ],
   "tip": "Test Reverse from a cold start and again after restarting. Stop if the rear view is delayed, reversed, blocked or missing, or a sensor warning appears.",
   "tools": [
    {
     "name": "Two wheel chocks",
     "why": "Keep the car still in R.",
     "lesson": "tool-safegear",
     "when": "Before the Reverse test · At one wheel"
    },
    {
     "name": "Cardboard box",
     "why": "Proves that left is left in the rear picture.",
     "lesson": "",
     "when": "Before the Reverse test · Behind the driver’s side"
    },
    {
     "name": "Phone",
     "why": "Films the screen while you are at the trunk.",
     "lesson": "",
     "when": "With the rear picture on · Driver’s seat"
    }
   ],
   "decision": [
    "Doors, windows and trunk work, and the rear view shows the box on the left automatically.",
    "The sides are reversed, a picture flickers or a warning stays on.",
    "Keep the car parked. Check the documented rear image setting or ask Joying about the fault.",
    "lens"
   ],
   "sources": [
    [
     "Nissan owner’s manual, air bag light, page 85",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=85"
    ],
    [
     "Nissan owner’s manual, blind spot lights, page 312",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=312"
    ],
    [
     "Nissan owner’s manual, window reset, page 179",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=179"
    ],
    [
     "Nissan owner’s manual, front sensor message, page 355",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=355"
    ],
    [
     "Nissan recall sheet: the parked Reverse test, page 3",
     "https://static.nhtsa.gov/odi/rcl/2023/RCRIT-23V628-7506.pdf#page=3"
    ]
   ]
  },
  "space": {
   "title": "Find a flat, bright place",
   "lines": [
    {
     "do": "Find a flat, open area.",
     "how": "Leave enough room for the car, all mats and the gaps in the confirmed setup diagram."
    },
    {
     "do": "Pick a dry, cloudy morning.",
     "how": "The app needs even light. Sun on one side, hard shadows, puddles and wind all upset it."
    },
    {
     "do": "Park straight and set the parking brake.",
     "how": "Front wheels straight, mirrors out, trunk empty, doors closed. Wipe all four lenses."
    },
    {
     "do": "Lay out what you need.",
     "how": "You need the cloths, a tape with centimeters, eight full water bottles, a pen, paper and Joying’s 4-digit code."
    },
    {
     "do": "Follow the app’s power instructions.",
     "how": "Measure with the car off. If the engine must run during setup, stay in Park outdoors."
    }
   ],
   "tip": "Set up the surround view once the four feeds and automatic rear view pass the parked tests.",
   "tools": [
    {
     "name": "25-foot tape with centimeters",
     "why": "The app wants every number in centimeters.",
     "lesson": "tool-measurekit",
     "when": "Before you leave home · In the car"
    },
    {
     "name": "Floor cloths and eight water bottles",
     "why": "The cloths show the app where the ground is.",
     "lesson": "mats",
     "when": "Before you leave home · In the car"
    },
    {
     "name": "Two soft cloths, one damp and one dry",
     "why": "Clean the lenses. Never use alcohol on a lens.",
     "lesson": "",
     "when": "Before the setup · All four cameras"
    }
   ],
   "decision": [
    "Level, dry ground with even light and nothing near the car.",
    "Sun on one side, wind, or something stands close to the car.",
    "Move the car or wait for a better hour. The app takes shadows for black squares.",
    "mats"
   ],
   "sources": [
    [
     "Joying video: the whole setup on one page",
     "https://www.youtube.com/watch?v=Ezh44it_B5g&t=75s"
    ],
    [
     "Installer video: place and light",
     "https://www.youtube.com/watch?v=jm09B4D0a6I"
    ],
    [
     "Nissan owner’s manual, cleaning a camera, page 233",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=233"
    ],
    [
     "Nissan owner’s manual, size of the car, page 528",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=528"
    ]
   ]
  },
  "mats": {
   "title": "Lay the floor cloths",
   "lines": [
    {
     "do": "Open the setup page with Joying’s code.",
     "how": "Match the number, size and pattern of the mats to the picture in your app.",
     "confirm": "the exact layout for your receiver"
    },
    {
     "do": "Place the long mats across the front and rear.",
     "how": "Check each bumper gap separately. For the four-piece set, place the side mats as shown in Joying’s diagram.",
     "confirm": "the front and rear gaps"
    },
    {
     "do": "Center both cloths on the car.",
     "how": "Measure from each front tire to the cloth’s corner on its side. Both numbers must match. Do the same at the back."
    },
    {
     "do": "Measure both diagonals between the cloths.",
     "how": "Front left to rear right, then front right to rear left. If both match, the cloths lie straight."
    },
    {
     "do": "Pull out every fold and add the bottles.",
     "how": "Put them on the edges, never on a black square. Every square must lie flat and in even light."
    }
   ],
   "hold": "Confirm the print, target sizes and bumper gaps with Joying for your receiver.",
   "tip": "The four-piece example has two checkerboard side mats. Follow your app for their positions. Never take spacing from the animation.",
   "tools": [
    {
     "name": "Floor cloths",
     "why": "Use sedan mats that match the app’s print, dimensions and count.",
     "lesson": "tool-measurekit",
     "when": "Before setup · On the ground"
    },
    {
     "name": "Eight full water bottles",
     "why": "Hold the edges down.",
     "lesson": "",
     "when": "After the cloths lie straight · On the edges"
    },
    {
     "name": "25-foot tape with centimeters",
     "why": "Checks that the cloths sit straight.",
     "lesson": "tool-measurekit",
     "when": "Before the bottles · Tires and squares"
    }
   ],
   "decision": [
    "The cloths lie flat and straight, and match the picture in the app.",
    "Left and right numbers differ, or no picture looks like your cloths.",
    "Move the cloth, not the numbers in the app. If no picture matches, send Joying a photo of the page.",
    "space"
   ],
   "sources": [
    [
     "Joying video: the code and the seven pictures",
     "https://www.youtube.com/watch?v=Ezh44it_B5g&t=145s"
    ],
    [
     "Owner video: centering the cloths",
     "https://www.youtube.com/watch?v=6anpJAK6E9g&t=996s"
    ],
    [
     "Joying demo · separate front and rear measurements",
     "https://www.youtube.com/watch?v=Ezh44it_B5g&t=443s"
    ],
    [
     "VseeKan Auto 3D 4Cloth · example print",
     "https://www.aliexpress.us/item/3256808214633387.html"
    ]
   ]
  },
  "dimensions": {
   "title": "Measure in centimeters",
   "lines": [
    {
     "do": "Measure the app’s length field.",
     "how": "Use the exact two points shown for your preset. Write each measurement in centimeters."
    },
    {
     "do": "Measure both bumper gaps.",
     "how": "Use the points named in the matching setup diagram and record each gap separately."
    },
    {
     "do": "Check the app’s width field.",
     "how": "Confirm where its width and side offset start and end. Measure only the fields it asks for."
    },
    {
     "do": "Check the camera height fields.",
     "how": "If the app asks for height, use its diagram to find the point on each lens and measure from level ground."
    },
    {
     "do": "Measure everything again.",
     "how": "Compare the numbers. If they differ or a field is unclear, recheck it before using the app."
    }
   ],
   "tip": "If the app asks for the wheelbase, type 282.5, which is Nissan’s own number in centimeters.",
   "tools": [
    {
     "name": "25-foot tape with centimeters",
     "why": "One tape for every distance.",
     "lesson": "tool-measurekit",
     "when": "With the cloths in place · Around the car"
    },
    {
     "name": "Paper and pen",
     "why": "Two columns, one for each time you measure.",
     "lesson": "",
     "when": "Before you type anything · Beside the car"
    }
   ],
   "decision": [
    "Every distance has two numbers that match.",
    "The app asks for something you did not measure, like Body offset.",
    "Leave the page open and ask Joying which number belongs there. Never copy numbers from a video of another car.",
    "corners"
   ],
   "sources": [
    [
     "Joying video: the page with the numbers",
     "https://www.youtube.com/watch?v=Ezh44it_B5g&t=160s"
    ],
    [
     "Owner video: measuring step by step",
     "https://www.youtube.com/watch?v=6anpJAK6E9g&t=883s"
    ],
    [
     "Nissan owner’s manual, wheelbase, page 529",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=529"
    ]
   ]
  },
  "corners": {
   "title": "Let the app find the corners",
   "lines": [
    {
     "do": "Check the four pictures first.",
     "how": "Each camera must see its whole cloth, without shadow or glare. Sit inside with all doors closed."
    },
    {
     "do": "Enter the measurements.",
     "how": "Read each required field back and start the search for your confirmed preset."
    },
    {
     "do": "Check the selected targets.",
     "how": "Each cross must sit on the printed corner shown in your app’s preset diagram."
    },
    {
     "do": "Adjust a misplaced cross.",
     "how": "Use the controls your app shows. Check the enlarged image and save the change if the app asks."
    },
    {
     "do": "Use manual setup if needed.",
     "how": "Check for folds, shadows and wrong numbers first. Follow Joying’s steps for your app if search keeps failing."
    }
   ],
   "tip": "Use the camera and target order shown by the app for your preset.",
   "tools": [
    {
     "name": "Your sheet of numbers",
     "why": "Type them in and read them back.",
     "lesson": "dimensions",
     "when": "Before the search · Driver’s seat"
    },
    {
     "name": "Joying’s 4-digit code",
     "why": "Opens the setup page.",
     "lesson": "activation",
     "when": "Before the search · On the screen"
    }
   ],
   "decision": [
    "Every marker sits on the printed corner the app shows for that camera.",
    "The search fails, or a marker sits on the wrong corner.",
    "Check mat placement, lighting and measurements. Use Joying’s help for any remaining mismatch.",
    "mats"
   ],
   "sources": [
    [
     "Joying video: search and crosses",
     "https://www.youtube.com/watch?v=Ezh44it_B5g&t=214s"
    ],
    [
     "Owner video: setting the crosses by hand",
     "https://www.youtube.com/watch?v=6anpJAK6E9g&t=1104s"
    ],
    [
     "Installer video: why the setup fails",
     "https://www.youtube.com/watch?v=jm09B4D0a6I"
    ]
   ]
  },
  "seams": {
   "title": "Check the view from above",
   "lines": [
    {
     "do": "Look at all four corners of the car.",
     "how": "Lines on the cloths must run straight from one picture into the next. None may jump or double."
    },
    {
     "do": "Confirm it, or run the setup again.",
     "how": "A big jump means a wrong number or a crooked camera. Use fine tuning only for a last small step."
    },
    {
     "do": "Switch the car off and on, then look again.",
     "how": "The view from above must look the same as before. If it does not, save it once more."
    },
    {
     "do": "Save a copy if the app allows it.",
     "how": "If your app has Export, use its steps and keep the backup with your setup notes."
    },
    {
     "do": "Look around the car yourself every time.",
     "how": "A wall or a person can look bent or vanish where two pictures meet."
    }
   ],
   "tip": "If a camera is ever moved or replaced, the setup has to be done again.",
   "tools": [
    {
     "name": "USB stick",
     "why": "Optional if your app supports USB export.",
     "lesson": "",
     "when": "After you confirm · USB cable of the radio box"
    }
   ],
   "decision": [
    "All lines run straight at the four corners, also after a restart.",
    "A line jumps, doubles or disappears.",
    "Check the folds, the numbers and the crosses of the two cameras that meet there. Then run the setup again.",
    "corners"
   ],
   "sources": [
    [
     "Joying video: the finished view from above",
     "https://www.youtube.com/watch?v=Ezh44it_B5g&t=360s"
    ],
    [
     "Joying video: fine tuning and saving a copy",
     "https://www.youtube.com/watch?v=Ezh44it_B5g&t=600s"
    ],
    [
     "Nissan owner’s manual, blind corners, page 234",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=234"
    ]
   ]
  },
  "checkdrive": {
   "title": "Last check, then normal driving",
   "lines": [
    {
     "do": "Go through your list from the first step.",
     "how": "Test the sound, the wheel buttons, a call, the lights and the hazard button. Everything must work as it did then."
    },
    {
     "do": "Press every pedal and pull both releases.",
     "how": "The hood and the fuel door must open as before. Buckle each back seat belt once."
    },
    {
     "do": "Test Reverse one last time.",
     "how": "With the car secured and clear behind, hold the brake. The new rear picture must come up by itself."
    },
    {
     "do": "Clear the car before driving.",
     "how": "Remove tools and chocks. Drive only after the rear view, mounts and all checks pass."
    },
    {
     "do": "Check the trunk and carpet after rain.",
     "how": "If you find dampness near a new cable entry, stop using the kit until the entry is checked."
    }
   ],
   "tip": "In a car wash, keep the high-pressure hose away from all four cameras.",
   "tools": [
    {
     "name": "Your list from the first step",
     "why": "Shows what worked before you started.",
     "lesson": "baseline",
     "when": "Before everyday driving · Driver’s seat"
    },
    {
     "name": "Flashlight",
     "why": "Finds a lost clip or tool under the seats.",
     "lesson": "",
     "when": "Before everyday driving · Cabin and trunk"
    },
    {
     "name": "Paper towel",
     "why": "Shows a leak that you cannot see.",
     "lesson": "",
     "when": "After the first rain · Trunk and front carpet"
    }
   ],
   "decision": [
    "The rear picture comes up by itself, mounts are secure, and no warning light stays on.",
    "The rear picture is late or missing, or a warning stays on.",
    "Keep the car parked. Follow the battery steps and Joying’s wiring diagram to restore and test Normal reverse if needed.",
    "fault"
   ],
   "sources": [
    [
     "Your list from the first step",
     "#baseline"
    ],
    [
     "Nissan recall sheet: the parked Reverse test, page 3",
     "https://static.nhtsa.gov/odi/rcl/2023/RCRIT-23V628-7506.pdf#page=3"
    ],
    [
     "US rule: rear picture within 2 seconds",
     "https://www.law.cornell.edu/cfr/text/49/571.111"
    ],
    [
     "Nissan owner’s manual, water and the camera, page 232",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=232"
    ]
   ]
  },
  "fault": {
   "title": "Something wrong?",
   "lines": [
    {
     "do": "Switch off and step away if it smokes.",
     "how": "Call for help if you see fire. An air bag light that stays on in the gauges means no driving.",
     "stop": true
    },
    {
     "do": "Check the blue fuse if nothing starts.",
     "how": "Do the battery steps, then pull it from the black socket. If its metal strip is whole, refit it and push every plug in."
    },
    {
     "do": "Check the camera setting if Reverse stays black.",
     "how": "Use Normal reverse, or AVM 360 once the four cameras are in. Then do the battery steps and check the yellow plug.",
     "confirm": "menu names on your screen"
    },
    {
     "do": "Check the car choice for wrong wheel buttons.",
     "how": "Open Settings, Common, Model and pick the name on the small box’s label. The white switch must stand at CAN."
    },
    {
     "do": "Unplug the new harness from the car.",
     "how": "Do the battery steps first. If the fault goes away, send Joying a photo and a short video."
    }
   ],
   "tip": "Gray stripes usually mean the wrong picture format, so try CVBS N for the backup camera.",
   "tools": [
    {
     "name": "Your list from before",
     "why": "Shows what worked with the old radio.",
     "lesson": "baseline",
     "when": "Before you change anything · Driver’s seat"
    },
    {
     "name": "Your plug photos",
     "why": "Show where every plug belongs.",
     "lesson": "plugs",
     "when": "Before you touch a plug · Behind the dash"
    },
    {
     "name": "Storage switch",
     "why": "Push it fully in if half of the car seems dead.",
     "lesson": "",
     "when": "With the car switched off · Fuse panel left of the steering wheel"
    }
   ],
   "decision": [
    "You found it and the whole first test passes again.",
    "A blown fuse, an air bag light, or a fault that comes back.",
    "A blown fuse can mean the wrong harness, so do not just put in a new one. Ask Joying, or put the old radio back.",
    "restore"
   ],
   "sources": [
    [
     "Nissan fault check, page 15",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/S/1XS39.PDF#page=15"
    ],
    [
     "Joying video: choosing the car",
     "https://www.youtube.com/watch?v=vYyFQUFdi-E&t=224s"
    ],
    [
     "Joying video: the camera setting",
     "https://www.youtube.com/watch?v=lUZdvCqmFVs&t=283s"
    ],
    [
     "Video: two harnesses, one blown fuse",
     "https://www.youtube.com/watch?v=MutjcZTvV44&t=469s"
    ],
    [
     "Nissan owner’s manual, air bag light, page 98",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=98"
    ],
    [
     "Nissan owner’s manual, storage switch, page 171",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=171"
    ]
   ]
  },
  "restore": {
   "title": "Put the old radio back",
   "lines": [
    {
     "do": "Do the battery steps again.",
     "how": "Both waits of 3 minutes count here too. Have the old radio, its cover, the four bolts and your photos ready."
    },
    {
     "do": "Take the new parts out.",
     "how": "Use the approved cover and bolt steps. Support both parts before removing or unplugging the new unit."
    },
    {
     "do": "Plug the old radio in by number.",
     "how": "Restore any removed factory brackets first. Support the chassis and reconnect each plug using your photos and numbers."
    },
    {
     "do": "Slide the radio in and start four bolts.",
     "how": "Support the radio while starting each bolt by hand. Refit the cover once the fasteners are secure."
    },
    {
     "do": "Put the battery clamp back and test.",
     "how": "Follow the steps under Reconnect the battery. Check both air bag lights, the sound and Reverse before you drive."
    }
   ],
   "tip": "If the lines in the backup picture look wrong, turn the wheel fully left and right with the engine on, then drive straight for more than 5 minutes.",
   "tools": [
    {
     "name": "Old radio, old cover, four bolts",
     "why": "Everything you need for the way back.",
     "lesson": "plugs",
     "when": "Before you open the dash · On a towel"
    },
    {
     "name": "Your photos and numbers",
     "why": "Every plug goes back to its own socket.",
     "lesson": "plugs",
     "when": "Before you plug in · Back of the old radio"
    },
    {
     "name": "10 mm socket, ratchet, short extension",
     "why": "For the four bolts and the battery nut.",
     "lesson": "tool-socket",
     "when": "Before you open the dash · Beside you"
    }
   ],
   "decision": [
    "The old radio plays, Reverse shows its picture, and no warning light stays on.",
    "A plug or a bolt is left over, or a light stays on.",
    "Compare with your photos before you drive.",
    "fault"
   ],
   "sources": [
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Disconnect the battery",
     "#off"
    ],
    [
     "Reconnect the battery",
     "#reconnect"
    ],
    [
     "Nissan owner’s manual, lines in the backup picture, page 230",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=230"
    ]
   ]
  },
  "tool-socket": {
   "title": "10 mm socket and ratchet",
   "lines": [
    {
     "do": "Click the extension onto the ratchet.",
     "how": "Then push the 10 mm socket onto the end. This set fits the radio bolts and the battery nut."
    },
    {
     "do": "Push the socket fully over the bolt.",
     "how": "It must sit straight and not wobble. A crooked socket slips and damages the head."
    },
    {
     "do": "Set the small lever for the direction.",
     "how": "The lever is on the back of the ratchet. Left loosens, right tightens."
    },
    {
     "do": "Pull slowly with one hand.",
     "how": "Hold the socket with your other hand, so the ratchet cannot jump against the glass."
    },
    {
     "do": "Take another socket if it slips.",
     "how": "The right one says 10 mm on its side. An inch size that looks close is wrong."
    }
   ],
   "tip": "Start every bolt with your fingers and use the ratchet only for the last turns.",
   "tools": [
    {
     "name": "10 mm socket",
     "why": "Fits the four radio bolts and the battery nut.",
     "lesson": "",
     "when": "Before you turn · On the bolt head"
    },
    {
     "name": "Ratchet",
     "why": "Turns the socket in tight places.",
     "lesson": "",
     "when": "Before you turn · In your hand"
    },
    {
     "name": "Short extension",
     "why": "Reaches the two lower radio bolts.",
     "lesson": "",
     "when": "For the lower bolts · Beside the screen"
    }
   ],
   "decision": [
    "The socket sits straight and does not wobble.",
    "It slips, wobbles or falls off the extension.",
    "Stop and take the right size before the bolt head is damaged.",
    "screws"
   ],
   "sources": [
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Nissan drawing of the nut, page 5",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/S/1XS39.PDF#page=5"
    ]
   ]
  },
  "tool-bits": {
   "title": "Trim tools and screwdriver",
   "lines": [
    {
     "do": "Use plastic tools on all trim.",
     "how": "Metal leaves marks. The screwdriver is only for screws."
    },
    {
     "do": "Match the edge to the removal drawing.",
     "how": "Use a plastic tool only at a confirmed release point. Stay clear of the glass."
    },
    {
     "do": "Check the other end.",
     "how": "If the cover resists, stop. Use a light to see what is holding it before lifting."
    },
    {
     "do": "Lift push pins with the forked tool.",
     "how": "Raise the small round center first. Then slide the fork under the pin and lift it straight out."
    },
    {
     "do": "Choose a Phillips tip that fills the cross.",
     "how": "It must not wobble. Push firmly while you turn."
    }
   ],
   "tip": "Never use silicone spray near plugs, because Nissan says it can harm electrical parts.",
   "tools": [
    {
     "name": "Hooked and flat plastic tools",
     "why": "Protect the trim at a confirmed release point.",
     "lesson": "",
     "when": "Before you lift trim · Behind the screen"
    },
    {
     "name": "Forked tool",
     "why": "Lifts the push pins in the trunk later.",
     "lesson": "",
     "when": "For the camera job · Trunk lining"
    },
    {
     "name": "Phillips screwdriver",
     "why": "For the screws that came with the kit.",
     "lesson": "",
     "when": "Before you assemble the frame · On a table"
    }
   ],
   "decision": [
    "The trim lifts without a mark and the screwdriver does not wobble.",
    "Cracking sounds or plastic that turns white.",
    "Stop and move closer to the clip that still holds.",
    "cover"
   ],
   "sources": [
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Nissan bulletin about silicone spray",
     "https://static.nhtsa.gov/odi/tsbs/2023/MC-10239062-0001.pdf#page=1"
    ],
    [
     "Video: 2020 Altima SR, radio out",
     "https://www.youtube.com/watch?v=Vnq0ivAemcQ"
    ]
   ]
  },
  "tool-torque": {
   "title": "Small torque wrench",
   "lines": [
    {
     "do": "Use it only for the battery nut.",
     "how": "It clicks when the nut is tight enough. Pulling harder can damage the clamp."
    },
    {
     "do": "Get a small one in inch-pounds.",
     "how": "A big wrench for wheel nuts starts far too high."
    },
    {
     "do": "Set it to 44 inch-pounds.",
     "how": "That is Nissan’s 5 N·m, a light pull. Never mix it up with foot-pounds."
    },
    {
     "do": "Pull slowly until it clicks.",
     "how": "Then stop. One click is enough."
    },
    {
     "do": "Tighten by feel without this wrench.",
     "how": "Use the short ratchet and a light pull. The clamp must not turn by hand."
    }
   ],
   "tip": "Most of Nissan’s sheets for this car give 5 to 5.4 N·m, which is 44 to 48 inch-pounds.",
   "tools": [
    {
     "name": "Small torque wrench",
     "why": "Stops you from pulling too hard.",
     "lesson": "",
     "when": "For the last turns · Minus clamp nut"
    },
    {
     "name": "10 mm socket",
     "why": "Fits the nut.",
     "lesson": "tool-socket",
     "when": "For the last turns · Minus clamp nut"
    }
   ],
   "decision": [
    "One click, and the clamp does not turn by hand.",
    "No click, or the clamp still turns.",
    "Check that the scale says inch-pounds and that the clamp is all the way down.",
    "reconnect"
   ],
   "sources": [
    [
     "Nissan nut and window check, page 20",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=20"
    ],
    [
     "Nissan recall bulletin, clamp nut, page 6",
     "https://static.nhtsa.gov/odi/rcl/2026/RCRIT-26V526-7989.pdf#page=6"
    ]
   ]
  },
  "tool-safegear": {
   "title": "Glasses, chocks and towels",
   "lines": [
    {
     "do": "Wear safety glasses at the battery.",
     "how": "Take off rings and watches too. Wear the glasses again when you pull clips."
    },
    {
     "do": "Put both chocks at one wheel.",
     "how": "One goes in front of it, the other behind it. Then the car cannot roll."
    },
    {
     "do": "Cover the loose battery clamp.",
     "how": "Pull a dry rubber glove over it and tie it back with the strap."
    },
    {
     "do": "Use two thick towels.",
     "how": "One protects the shifter and console. The other is for the old radio and the new screen."
    },
    {
     "do": "Give every job its own bag.",
     "how": "Write the name on it. Then no bolt or clip gets lost."
    }
   ],
   "tools": [
    {
     "name": "Safety glasses",
     "why": "Protect your eyes at the battery and when clips jump.",
     "lesson": "",
     "when": "Before battery work · At the battery"
    },
    {
     "name": "Two wheel chocks",
     "why": "Keep the car from rolling.",
     "lesson": "",
     "when": "Before you start · At one wheel"
    },
    {
     "name": "Dry rubber glove and strap",
     "why": "Cover the loose clamp and hold it back.",
     "lesson": "",
     "when": "As soon as the clamp is off · At the battery"
    },
    {
     "name": "Two thick towels",
     "why": "Protect the car, the old radio and the new screen.",
     "lesson": "",
     "when": "Before you open the dash · Console and table"
    }
   ],
   "decision": [
    "The car cannot roll and everything lies within reach.",
    "You have no chocks or no glasses.",
    "Buy them first. They cost little.",
    "park"
   ],
   "sources": [
    [
     "Nissan battery steps, page 6",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/W/X/1WX32.PDF#page=6"
    ],
    [
     "Nissan bulletin, taped clamp and second wait, page 3",
     "https://static.nhtsa.gov/odi/tsbs/2023/MC-10240538-0001.pdf#page=3"
    ],
    [
     "Nissan owner’s manual, battery warnings, page 468",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=468"
    ]
   ]
  },
  "tool-measurekit": {
   "title": "Supplies for the cameras",
   "lines": [
    {
     "do": "Set aside the camera supplies.",
     "how": "You can order them with the screen. Use them when you fit the four cameras."
    },
    {
     "do": "Get string and a 25-foot tape.",
     "how": "The string shows how long a cable must be. The tape must show centimeters, because the app asks for them."
    },
    {
     "do": "Get painter’s tape and alcohol wipes.",
     "how": "The tape holds a camera for a test. The wipes clean the paint before a camera is stuck on."
    },
    {
     "do": "Get cable ties and cloth tape.",
     "how": "Nissan ties its own cables every 4 to 5 inches. Cloth tape stops them from rattling."
    },
    {
     "do": "Check the mat pattern before ordering.",
     "how": "Match Joying’s layout and measurements. Full water bottles hold the cloths flat."
    }
   ],
   "tip": "A thin bendy pull strip helps you bring a cable through the trunk and under the carpet edge.",
   "tools": [
    {
     "name": "String and 25-foot tape",
     "why": "Measure the cable paths and the floor.",
     "lesson": "",
     "when": "Before the camera job · Around the car"
    },
    {
     "name": "Painter’s tape and alcohol wipes",
     "why": "Hold a camera for a test and clean the paint.",
     "lesson": "",
     "when": "Before the camera job · At each camera place"
    },
    {
     "name": "Cable ties and cloth tape",
     "why": "Hold the new cables and keep them quiet.",
     "lesson": "",
     "when": "During the camera job · Along the cables"
    },
    {
     "name": "Floor cloths and water bottles",
     "why": "Only for the view from above.",
     "lesson": "mats",
     "when": "For the last camera step · On the ground"
    }
   ],
   "decision": [
    "The new screen works and you are ready for the cameras.",
    "The mat seller shows a different target size or pattern.",
    "Ask Joying for the preset diagram and compare all four pieces before buying.",
    "length"
   ],
   "sources": [
    [
     "Nissan cable tie spacing, page 12",
     "https://www.nissan-techinfo.com/asistgc_1/USENG/diskdocs/1/X/S/1XS39.PDF#page=12"
    ],
    [
     "VseeKan Auto 3D 4Cloth · example print",
     "https://www.aliexpress.us/item/3256808214633387.html"
    ],
    [
     "Joying camera page",
     "https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html"
    ]
   ]
  },
  "tool-holdtools": {
   "title": "Camera holders",
   "lines": [
    {
     "do": "Leave your drill in its box.",
     "how": "Stick-on camera holders need no hole. Joying shows them for the side cameras in its newest video."
    },
    {
     "do": "Ask Joying for the stick-on side holders.",
     "how": "They sit on the door, just below the mirror. A thin strip hides the cable.",
     "confirm": "they come with your kit"
    },
    {
     "do": "Ask for the front and rear holders.",
     "how": "Get a photo of both on a 2025 Altima before you fix anything."
    },
    {
     "do": "Wait for the exact hole size.",
     "how": "Round cameras need a hole, and some kits bring their own cutter. Drill nothing before Joying sends the size."
    },
    {
     "do": "Never drill near the front badge.",
     "how": "A sensor for the automatic brakes sits behind it. Leave the grille, the bumpers and the doors whole too."
    }
   ],
   "tools": [
    {
     "name": "Alcohol wipes",
     "why": "Clean the paint before a holder is stuck on.",
     "lesson": "tool-measurekit",
     "when": "Before you fix a holder · On the paint"
    },
    {
     "name": "Phone",
     "why": "Photos of the places for Joying.",
     "lesson": "",
     "when": "Before you order · Around the car"
    }
   ],
   "decision": [
    "Your kit has a holder for every camera and Joying showed you where each one goes.",
    "A holder is missing, or a place is not clear.",
    "Fix nothing yet. Ask Joying for a photo.",
    "permanent"
   ],
   "sources": [
    [
     "Joying video: stick-on cameras",
     "https://www.youtube.com/watch?v=Ezh44it_B5g"
    ],
    [
     "Joying camera page",
     "https://www.joyingauto.com/a-complete-set-of-360-camera-with-4pcs-monitors-1080p-sony-imx307-sensor.html"
    ],
    [
     "Nissan owner’s manual, sensor at the front badge, page 356",
     "https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/altima/2025/2025-nissan-altima-owner-manual.pdf#page=356"
    ]
   ]
  },
  "refit": {
   "title": "Close the dash",
   "lines": [
    {
     "do": "Switch the car off.",
     "how": "Close the dash only after the first test passes. Do the battery steps again before unplugging anything."
    },
    {
     "do": "Check behind the screen with a light.",
     "how": "Keep wires clear of the fan and frame. Check for pinches or sharp bends."
    },
    {
     "do": "Secure the supported unit.",
     "how": "Use the mounting points and fasteners specified for your frame. Start by hand and tighten as directed.",
     "confirm": "where your four bolts go"
    },
    {
     "do": "Fit the approved winged cover.",
     "how": "Follow the kit’s clip instructions. From your seat, recheck the road, gauges, air bag indicator and controls.",
     "confirm": "new cover replaces the old one"
    },
    {
     "do": "Repeat the parked Reverse test.",
     "how": "Check on the first cold start and again after restarting. The factory rear picture must appear promptly by itself and stay clear."
    }
   ],
   "tip": "Keep the car parked if the rear view is late, unclear or missing, or if the screen blocks a control or indicator.",
   "tools": [
    {
     "name": "10 mm socket, ratchet, short extension",
     "why": "For the four bolts from your bag.",
     "lesson": "tool-socket",
     "when": "Before the cover goes on · Both sides of the frame"
    },
    {
     "name": "Cloth and magnet on a stick",
     "why": "Catch a bolt before it drops into the dash.",
     "lesson": "screws",
     "when": "While you start the bolts · In the gaps"
    },
    {
     "name": "Flashlight",
     "why": "Shows pinched wires.",
     "lesson": "",
     "when": "Before the cover goes on · Behind the screen"
    },
    {
     "name": "Two wheel chocks",
     "why": "Keep the car still for the last Reverse test.",
     "lesson": "tool-safegear",
     "when": "Before you drive · At one wheel"
    }
   ],
   "decision": [
    "The cover sits flat, all controls and indicators are clear, and Reverse shows a clear picture by itself.",
    "The cover will not sit flat, something is blocked or the Reverse check fails.",
    "Keep the car parked. Follow the battery steps before checking anything behind the screen.",
    "function"
   ],
   "sources": [
    [
     "Metra sheet for a frame in this dash",
     "https://www.metraonline.com/product/99-7637/documents/file/INST99-7637.pdf"
    ],
    [
     "Metra drawing of this dash, page 2",
     "https://metraonline.nyc3.digitaloceanspaces.com/system-assets/485be005b594047a9a6ad2b7e1ad47cfe5f274557e4276e8c61a9843c78dbc6e.pdf#page=2"
    ],
    [
     "Short video: why the bracket matters",
     "https://www.youtube.com/watch?v=nBI8WAC4XuI"
    ],
    [
     "Nissan repair manual, 35 dollars for one day",
     "https://www.nissan-techinfo.com/?tab=subscriptions"
    ],
    [
     "The safe Reverse test",
     "#function"
    ]
   ]
  }
 },
 "views": {
  "baseline": [
   null,
   "baseline 1 3",
   "baseline 0 .6",
   "restore 4.6 5",
   null
  ],
  "records": [
   "park 0 1",
   "minus 3.5 5",
   "cover 3 4",
   "off 2 3",
   "plugs 0 1"
  ],
  "plan": [
   null,
   null,
   "plan 4.5 5",
   "fix 0 1",
   "off 3 4"
  ],
  "tools": [
   "tools 1 2",
   "screws 4 5",
   "cover 0 .6",
   "tools 2 3",
   "main 4 5"
  ],
  "park": [
   "park 1 2.2",
   "look 1 2",
   "look 0 1",
   "boot 0 1",
   "minus 0 .2 wide"
  ],
  "minus": [
   "minus 0 .6",
   "minus .6 1",
   "minus 2 2.6",
   "minus 2.6 3",
   "minus 3.5 5"
  ],
  "fault": [
   "function 0 .6",
   "main 3.02 3.62",
   "function 4 5",
   "function 1 1.6",
   "main 1.95 1.05"
  ],
  "avm": [
   "off 3 4",
   "refit 3.97 3.02",
   "main 3.88 3.96",
   "avm .65 2.65",
   "avm 2.65 3.52"
  ],
  "label": [
   "label 0 2",
   "label 3 4",
   "usb 3 3.31",
   "label 2 3",
   "usb 4 4.57"
  ],
  "activation": [
   "reconnect 1 2",
   "activation 1.52 1.97 wide",
   "activation 1.02 1.47",
   "activation 2.04 2.43",
   "activation 2.48 2.96"
  ],
  "lens": [
   null,
   "lens 1 3",
   "label 0 2",
   "lens 3 4",
   "lens 0 1"
  ],
  "reverse": [
   "park 1 2.2",
   "reverse 1.98 2.51",
   "reverse 2.61 2.72",
   "reverse 3.035 3.935",
   "reverse 3.935 4.4"
  ],
  "length": [
   "fix 0 1",
   "front .4 .75",
   "rear 3 4",
   "tool-measurekit 2 3",
   "rear 1 1.9"
  ],
  "front": [
   "front .36 .74",
   "front .74 .98",
   "front .98 .30 wide",
   "front .20 .52 wide",
   "front .52 .07 wide"
  ],
  "rear": [
   "rear 1 2",
   "rear 2 3",
   "rear 3 4.2",
   "rear 1 1.5",
   "boot .96 .06"
  ],
  "door": [
   "door 0 .8",
   "door .8 .17",
   "door .17 .91",
   "door .91 .41",
   "door .41 .03 wide"
  ],
  "boot": [
   "boot 0 1",
   "usb 3.35 3.48",
   "usb 3.49 3.61",
   "boot 1 .1",
   "boot .1 .97"
  ],
  "mirror": [
   "mirror .01 .92",
   "mirror .92 .24",
   "mirror .24 .83",
   "mirror .83 .23",
   "mirror .23 .97"
  ],
  "fix": [
   "label 3 4",
   "rear 2 3",
   "lens 0 1",
   "lens 0 1",
   "mirror .18 .92"
  ],
  "permanent": [
   "fix 1.1 1.86 wide",
   "permanent 0 1",
   "rear 2 3",
   "rear 2.5 3",
   "rear 1 2"
  ],
  "close": [
   "refit 4 5",
   "rear 1.8 .35",
   "boot .94 .04",
   "door .82 .12",
   "refit 3.48 4.3"
  ],
  "mounted": [
   "function 0 1",
   "door .34 .94",
   "lens 0 1",
   "mounted 4.52 4.99",
   "function 0 .5"
  ],
  "space": [
   "space 0 1",
   "space .6 1",
   "space 1 3",
   "tool-measurekit 1 5",
   "space 4 5"
  ],
  "mats": [
   "mats 0 1 wide",
   "mats 1 2 wide",
   "mats 2 3 wide",
   "mats 3 4 wide",
   "mats 4 5 wide"
  ],
  "dimensions": [
   "mats 2.08 2.38 wide",
   "mats 1 1.45 wide",
   "front .3 .55 wide",
   "fix .82 .98 wide",
   "dimensions 2 4"
  ],
  "corners": [
   "corners 3.5 4.5",
   "corners 0 .7 wide",
   "corners 3.1 3.4",
   "corners 2.4 3.4",
   "corners 4.4 5"
  ],
  "seams": [
   "seams 2 3.4",
   "seams 0 1",
   "seams 3.4 4",
   "seams 3.6 4",
   "seams 4 5"
  ],
  "checkdrive": [
   "function 2 3",
   "function 3.02 3.16",
   "refit 4 5",
   "park 1.9 1.2",
   "rear 1 2"
  ],
  "tool-socket": [
   null,
   "tool-socket 3 4",
   "tool-socket 1 2",
   "screws 3 4",
   "tool-socket 2 3"
  ],
  "tool-bits": [
   null,
   "cover 1 2",
   "cover 2 3",
   null,
   "tool-bits 2 3"
  ],
  "tool-torque": [
   "reconnect 2 3",
   null,
   null,
   null,
   "tool-socket 2.66 2.92 wide"
  ],
  "tool-safegear": [
   null,
   "park 1 2.2",
   "off 3 4",
   "cover 0 .6",
   "screws 4 5"
  ],
  "tool-measurekit": [
   null,
   null,
   null,
   null,
   "mats 4 5 wide"
  ],
  "tool-holdtools": [
   "fix 0 1",
   "fix .5 1",
   "tool-holdtools 0 1",
   "tool-holdtools 2 4",
   "front .4 .75"
  ],
  "trial": [
   "",
   "trial 1 1.999 wide",
   "",
   "",
   ""
  ]
 }
};

// Model-only view; the lesson and its narration retain their existing IDs.
GUIDE.modelViews={park:{3:'mechanical-key 0 5 wide'}};
