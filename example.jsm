.model jjmod jj(Rtype=1, Vg=2.8mV, Cap=0.064pF, R0=100ohm, Rn=16ohm, Icrit=0.1mA)
.model pjjmod jj(Rtype=1, Vg=2.8mV, Cap=0.064pF, R0=100ohm, Rn=16ohm, Icrit=0.1mA, PHI=PI)

.subckt jtl_squid   3       5     1     4
L1                  3       1   1.83pH 
L2                  3       4   1.67pH 
B1                  1       5   jjmod area=0.608
R1                  1       5   12.71ohm 
B2                  2       5   jjmod area=0.608
R2                  2       5   12.71ohm
B3                  4       2   pjjmod area=20
R3                  4       2   0.39ohm
.ends

.PARAM CTRL=650e-6
Ictrl ctrl0 ctrl1 DC CTRL
Iin 0 1 PWL(0 0 100p 0 1000p 200u) 
X00 jtl_squid  1  0 ctrl0 ctrl1

.tran 0.1p 1n 200p
.print I(Iin) V(1)
