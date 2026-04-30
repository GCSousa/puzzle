pieces = [
    [[1, 1, 1], [1, 1, 1]], # 6
    [[1, 1, 1, 1], [1, 0, 0, 0]], # L 5
    [[1, 1, 1, 1], [0, 1, 0, 0]], # Y 5
    [[1, 1, 1], [1, 1, 0]], # P 5
    [[1, 1, 1], [1, 0, 1]], # U 5
    [[1, 1, 1], [1, 0, 0], [1, 0, 0]], # V 5
    [[1, 1, 0], [0, 1, 1], [0, 0, 1]], # W 5
    [[1, 1, 0], [0, 1, 0], [0, 1, 1]] # Z 5
]

# Generate variations
def get_variations(shape):
    variations = []
    seen = set()
    for flip in [False, True]:
        current = [row[:] for row in shape]
        if flip:
            current = [row[::-1] for row in current]
        
        for rot in range(4):
            # rotate 90
            current = [list(x) for x in zip(*current[::-1])]
            
            s = str(current)
            if s not in seen:
                seen.add(s)
                variations.append(current)
    return variations

piece_variations = [get_variations(p) for p in pieces]

def solve(month, day):
    board = [[0]*7 for _ in range(7)]
    # invalid
    board[0][6] = 1
    board[1][6] = 1
    for i in range(4, 7):
        board[6][i] = 1
    
    # target
    m_y = month // 6
    m_x = month % 6
    board[m_y][m_x] = 1
    
    d_y = 2 + (day // 7)
    d_x = day % 7
    board[d_y][d_x] = 1
    
    def backtrack(piece_idx):
        if piece_idx == 8:
            return True
        
        # find empty
        sy, sx = -1, -1
        for y in range(7):
            for x in range(7):
                if board[y][x] == 0:
                    sy, sx = y, x
                    break
            if sy != -1: break
            
        if sy == -1: return True
        
        for var in piece_variations[piece_idx]:
            blocks = [(r, c) for r in range(len(var)) for c in range(len(var[0])) if var[r][c]]
            
            for b_r, b_c in blocks:
                try_y = sy - b_r
                try_x = sx - b_c
                
                if try_y < 0 or try_x < 0: continue
                if try_y + len(var) > 7 or try_x + len(var[0]) > 7: continue
                
                can_place = True
                for r, c in blocks:
                    if board[try_y + r][try_x + c] == 1:
                        can_place = False
                        break
                
                if can_place:
                    for r, c in blocks:
                        board[try_y + r][try_x + c] = 1
                    if backtrack(piece_idx + 1):
                        return True
                    for r, c in blocks:
                        board[try_y + r][try_x + c] = 0
        return False
        
    return backtrack(0)

print("Jan 1:", solve(0, 0))
print("Jan 2:", solve(0, 1))
print("Jul 24:", solve(6, 23))
