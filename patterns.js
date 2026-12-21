'use strict';
const patterns = [
[217,'Contains Duplicate','contains-duplicate','Sets',4,
'An RSVP list contains guest IDs 12, 7 and 12. Has anyone signed up twice?',
'Write down the IDs you have seen. Before adding the next ID, check whether it is already on your list.',
['12','7','12'],['Start with an empty set. Have you seen 12? No. Remember 12.','7 is new. Now you remember 12 and 7.','12 is already in the set. Return True immediately.'],
'containsDuplicate(self, nums)',`seen = set()
for guest in nums:
    if guest in seen:
        return True
    seen.add(guest)
return False`,
'The set holds earlier IDs only. Checking before adding prevents an ID from matching itself. The final False is outside the loop because every ID must be checked first.',
'Each ID is checked at most once. Average time O(n), extra space O(n).',
'Try [4, 2, 9] without looking at the code. What does it return?',['True','False'],1,
'Every ID is new, so the loop finishes and returns False. Now try [4, 4] and a single ID.',
'Change the function to return the first repeated ID, or None when every ID is unique.'],
[1480,'Running Sum of 1D Array','running-sum-of-1d-array','Running totals',5,
'Three check-in batches add 2, 3 and 1 guests. What total should the dashboard display after each batch?',
'Remember one total. Increase it for each batch and save its new value.',
['2','3','1'],['0 + 2 gives a first total of 2. Save [2].','2 + 3 gives 5. Save [2, 5].','5 + 1 gives 6. The answer is [2, 5, 6].'],
'runningSum(self, nums)',`total = 0
answer = []
for n in nums:
    total += n
    answer.append(total)
return answer`,
'append adds one item to the end of a list. Save the total after each update, including decreases.',
'One pass takes O(n) time. O(1) working space plus O(n) for the returned list.',
'What are the running totals of [3, -1, 2]?',['[3, 2, 4]','[3, -1, 2]','[4]'],0,
'Start at three, subtract one, then add two. Include each intermediate total.',
'Return the highest number of guests ever in the room. Negative changes represent departures.'],
[242,'Valid Anagram','valid-anagram','Counting',6,
'Two test runs print status letters in different orders. Did each status appear the same number of times in both runs?',
'Count each letter in the first string and subtract one for every matching letter in the second.',
['a','a','b'],['Start with counts for aba. There are two a letters and one b. Subtract the first a of aab.','Subtract the second a. No a letters remain.','Subtract b. All counts reach zero and the lengths match.'],
'isAnagram(self, s, t)',`if len(s) != len(t):
    return False
counts = {}
for ch in s:
    counts[ch] = counts.get(ch, 0) + 1
for ch in t:
    if counts.get(ch, 0) == 0:
        return False
    counts[ch] -= 1
return True`,
'get(ch, 0) supplies zero for a missing letter. Matching lengths and no overdrawn count guarantee that every letter was used.',
'O(n) time and O(k) space for k different letters.',
'Do "abb" and "aab" have matching counts?',['Yes','No'],1,
'The distinct letters match, but b occurs twice in the first string and once in the second.',
'Return a dictionary of missing and surplus letters instead of a yes-or-no answer.'],
[1,'Two Sum','two-sum','Dictionaries',7,
'Two teams must fill exactly 9 seats. Sizes are 2, 7 and 4. Which two positions should you choose?',
'For each size x ask whether 9 − x appeared earlier. Store positions so you can return them.',
['2','7','4'],['2 needs 7. The dictionary is empty. Save 2 at position 0.','7 needs 2. You already saved 2 at position 0. Return [0, 1].','The function already returned. It never needs to inspect 4.'],
'twoSum(self, nums, target)',`seen = {}
for i, value in enumerate(nums):
    need = target - value
    if need in seen:
        return [seen[need], i]
    seen[value] = i
return []`,
'enumerate gives the position and the value. The dictionary stores earlier positions. Looking up the partner first prevents using one position twice.',
'O(n) average time with O(n) additional space.',
'For [3, 3] and target 6, which positions work?',['[0, 0]','[3, 3]','[0, 1]'],2,
'Indices start at zero. Two different positions may contain the same number.',
'What should happen if there is no matching pair? Write a test before changing the contract.'],
[121,'Best Time to Buy and Sell Stock','best-time-to-buy-and-sell-stock','One pass',8,
'A latency chart reads 7, 2, 6, 3. Find the largest rise from an earlier measurement to a later one.',
'Keep the smallest earlier value and the best rise so far. Compare each new reading with the smallest one.',
['7','2','6','3'],['The first value is 7. Best rise is zero.','2 is the new minimum. There is no rise yet.','6 minus 2 gives a rise of 4.','3 minus 2 is only 1. Keep 4.'],
'maxProfit(self, prices)',`low = prices[0]
best = 0
for value in prices[1:]:
    best = max(best, value - low)
    low = min(low, value)
return best`,
'The minimum is updated as you move forward in time. This prevents buying after selling. The input has at least one value.',
'The scan is O(n). The slice creates an O(n) copy. Loop over all prices including the first to use O(1) extra space.',
'How large is the best positive rise for [9, 6, 2]?',['7','0','3'],1,
'The values only fall. There is no positive rise.',
'Return both positions of the best rise and handle ties consistently.'],
[125,'Valid Palindrome','valid-palindrome','Two pointers',9,
'A code should read the same in both directions after ignoring case and punctuation. Does “A-b-a” pass?',
'Clean the text first. Compare the outside letters and move both ends inward.',
['a','b','a'],['The left letter is a. Compare with the right end.','The middle letter can stand alone.','The right letter matches the left. There is no unequal pair.'],
'isPalindrome(self, s)',`clean = []
for ch in s:
    if ch.isalnum():
        clean.append(ch.lower())
left, right = 0, len(clean) - 1
while left < right:
    if clean[left] != clean[right]:
        return False
    left += 1
    right -= 1
return True`,
'isalnum keeps letters and digits. The loop checks a pair at a time and stops as soon as the two ends meet or cross.',
'O(n) time and O(n) storage for the cleaned text.',
'After cleaning, does “A, b! c” read the same backward?',['No','Yes'],0,
'The outside letters a and c differ. Also test an empty cleaned string.',
'Skip punctuation in the original string using the two pointers, without making a cleaned copy.'],
[20,'Valid Parentheses','valid-parentheses','Stacks',11,
'A nested event log opens and closes operations. Each closing mark must match the most recent opening mark.',
'Keep a stack. Add an opening mark to the top, then remove it only for the correct closing mark.',
['(','[',']',')'],['Push the first opening mark.','Push the square bracket above it.','The square bracket matches the top. Remove it.','Remove the matching parenthesis. An empty stack means the sequence is complete.'],
'isValid(self, s)',`opens = {")": "(", "]": "[", "}": "{"}
stack = []
for ch in s:
    if ch in opens:
        if not stack or stack.pop() != opens[ch]:
            return False
    else:
        stack.append(ch)
return not stack`,
'pop removes the last item. Check that one exists before removing it. A leftover opener is also a failure.',
'O(n) time and up to O(n) stack space.',
'Is ([)] valid?',['Yes','No'],1,
'The first closing parenthesis appears while the square bracket is still on top.',
'Return the position of the first mismatched closing mark. Decide how to report unclosed marks.'],
[704,'Binary Search','binary-search','Search',13,
'Find build 12 in a sorted release list. Each comparison can rule out part of the list.',
'Inspect the middle. If it is too small, discard it and everything to its left. If too big, discard the other half.',
['3','6','9','12','18'],['Start with positions 0 through 4. The list must be sorted.','Compute the middle position using whole-number division. It is 2.','Position 2 holds 9. Discard positions 0 through 2 because the target is larger.','Positions 3 through 4 remain. Their midpoint is 3. It holds 12, so return 3.','The search is finished. 18 is never inspected.'],
'search(self, nums, target)',`left, right = 0, len(nums) - 1
while left <= right:
    mid = (left + right) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] < target:
        left = mid + 1
    else:
        right = mid - 1
return -1`,
'The possible answers always lie between left and right inclusive. Moving past mid makes the range smaller every time.',
'Halving the remaining range gives O(log n) time and O(1) extra space.',
'Find 8 in [2, 4, 6]. What is returned?',['2','3','-1'],2,
'The remaining range becomes empty. No valid position contains 8.',
'Change the problem to find the first failing build. Which assumption would flaky tests break?']
].map(([num,name,slug,topic,week,story,hint,items,trace,sig,body,why,cost,ask,choices,answer,reason,variant])=>({num,name,slug,topic,week,story,hint,items,trace,sig,body,why,cost,ask,choices,answer,reason,variant,code:'class Solution:\n    def '+sig+':\n'+body.split('\n').map(x=>'        '+x).join('\n')}));
// One small decision between tracing the example and implementing the complete method.
const blanks=[
 ['if guest in seen:', ['if guest == seen:', 'if guest in seen:', 'if guest not in seen:'],1,'Which line asks whether this ID is already in the set?','in checks whether one value belongs to a collection. == compares the entire objects. We want to report a guest only when the ID has appeared before.'],
 ['total += n',['total = n','total += n','total = 0'],1,'Which line adds the current batch to the existing total?','+= keeps the running total. Assigning n would forget the earlier batches.'],
 ['counts[ch] -= 1',['counts[ch] -= 1','counts[ch] += 1','counts[ch] = 0'],0,'When the second string uses one letter, how do you consume just one copy?','Subtract exactly one. Setting the count to zero loses repeated letters.'],
 ['need = target - value',['need = value','need = target + value','need = target - value'],2,'If you have one team size, how do you find the missing size?','For 9 seats and a team of 2, the missing team has 7 people. Subtraction finds that size.'],
 ['low = min(low, value)',['low = value','low = min(low, value)','low = max(low, value)'],1,'How do you keep the smallest reading you have seen?','min keeps the lower of the previous low and the current reading.'],
 ['right -= 1',['right -= 1','right += 1','right = left'],0,'The outer letters match. How should the right position move?','The right position must move left by one to check the next inner pair.'],
 ['stack.append(ch)',['stack.pop()','stack.clear()','stack.append(ch)'],2,'How do you remember a new opening bracket above the older ones?','append puts it at the end. A later pop removes that most recent opening bracket first.'],
 ['left = mid + 1',['left = mid','left = mid + 1','right = mid - 1'],1,'The middle value is too small. Which assignment keeps only the larger candidates?','The middle position has already failed. Move one step beyond it so even a one-item interval shrinks.']
];
function fillGap(j,p){
 const [line,answers,idx,question,why]=blanks[j],ok=ui.gap===idx;
 return '<section class="panel work"><h2>Fill in one line</h2><p>'+h(question)+'</p>'+codeBox(p.body.replace(line,'___'),'Inside the function')+'<div class="actions">'+answers.map((v,i)=>btn('gap:'+i,h(v),'choice output '+(ui.gap===i?'chosen':''))).join('')+'</div>'+(ui.gap==null?'':'<div class="result '+(ok?'good':'')+'" role="status"><b>'+(ok?'That works.':'Try one more time.')+'</b><p>'+h(why)+'</p></div>')+'</section>'
}
