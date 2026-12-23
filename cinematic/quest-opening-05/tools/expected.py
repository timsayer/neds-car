"""Visible obstacles permitted in the five-line survey, by station and lane."""
def check_verge(stage,hits):
    first,last,lane,materials={
        11:(178,195,-6,('d4e6f6','abc6db')),
        12:(114,128,6,('317a71','deb487')),
        27:(226,243,6,('86786b','686660','afa794')),
    }[stage]
    assert hits and all(first<=s<=last and x==lane and desc.split()[0] in materials
                        and 0<height<2 for s,x,height,desc in hits),(stage,hits[:7])
