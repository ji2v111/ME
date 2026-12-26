cd /tmp/claude-0/s/896338210604/scratchpad/r2
R(){ nice -n 5 ../b3/bin/python room.py $1 $2 $PWD/f$1_$2 $3 $4 $5 2>&1 | grep -E "Error"; echo "$1 $2 $(date +%T)"; }
R p sky 1500 3250 28; R p sun 1500 3250 28; R p lamp 1500 3250 28; R p scr 750 1625 24; R p mask 1500 3250 16
R l sky 3520 2200 28; R l sun 3520 2200 28; R l lamp 3520 2200 28; R l scr 1760 1100 24; R l mask 3520 2200 16
