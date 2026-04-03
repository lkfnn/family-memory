const familyTree = {
  generation1: [
    { id: 'father', name: '李邻沣', gender: 'male', birth: '1929', death: '1996', spouse: 'mother' },
    { id: 'mother', name: '李淑芳', gender: 'female', birth: '1929', death: '2011', spouse: 'father' }
  ],
  generation2: [
    { id: 'son1', name: '李嘉隆', gender: 'male', spouse: 'wife1', parents: ['father', 'mother'] },
    { id: 'wife1', name: '何青云', gender: 'female', spouse: 'son1' },
    { id: 'son2', name: '李嘉勇', gender: 'male', spouse: 'wife2', parents: ['father', 'mother'] },
    { id: 'wife2', name: '乔金菊', gender: 'female', spouse: 'son2' },
    { id: 'son3', name: '李嘉钧', gender: 'male', spouse: 'wife3', parents: ['father', 'mother'] },
    { id: 'wife3', name: '高剑芳', gender: 'female', spouse: 'son3' }
  ],
  generation3: [
    { id: 'grandson1', name: '李凯文', gender: 'male', spouse: 'wife4', parents: ['son1', 'wife1'] },
    { id: 'wife4', name: '李英霞', gender: 'female', spouse: 'grandson1' },
    { id: 'granddaughter1', name: '李凯丽', gender: 'female', parents: ['son1', 'wife1'] },
    { id: 'grandson2', name: '李凯飞', gender: 'male', spouse: 'wife5', parents: ['son2', 'wife2'] },
    { id: 'wife5', name: '张荣爱', gender: 'female', spouse: 'grandson2' },
    { id: 'granddaughter2', name: '李凯莹', gender: 'female', parents: ['son2', 'wife2'] },
    { id: 'grandson3', name: '李众骞', gender: 'male', parents: ['son3', 'wife3'] },
    { id: 'granddaughter3', name: '李璟磊', gender: 'female', parents: ['son3', 'wife3'] },
    { id: 'granddaughter4', name: '李璟阳', gender: 'female', parents: ['son3', 'wife3'] }
  ],
  generation4: [
    { id: 'greatgrandson1', name: '李康泰', gender: 'male', parents: ['grandson1', 'wife4'] },
    { id: 'greatgranddaughter1', name: '李康慧', gender: 'female', parents: ['grandson1', 'wife4'] },
    { id: 'greatgrandson2', name: '李孟轩', gender: 'male', parents: ['grandson2', 'wife5'] }
  ]
};

const epitaph = `人非父母者，安知养育之恩。父德深厚，亲友尽知。母行贤淑，广传乡邻。
人皆喜位高财富，誉盈于身。亲则耿直刚正，嫉恶如仇，淡泊名利。
先父幼年丧母，国难避陕，学医中专，陕建汽运职医四十余载。
克己敬业，始终贯一，死而后已。
先母三岁丧父，年十七随夫嗣继长门。
内侍失明婆母，哺育吾辈，外应运动接高潮，出勤有定额，身心俱瘁，然面虽苍而身不弯，事虽繁而章不紊。
扫盲肄业竟终生不辍，年八旬仍手不释卷。
父母一生，秦晋两居，备受艰辛，惟勤惟俭，身正及人，功德可歌，每忆愧泣。
为彰祖风，刻石以记。`;

let currentPage = 'home';
let petals = [];
let animationId = null;
let typingInterval = null;

document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initFamilyTree();
  initEpitaph();
  initNameSelection();
  initPetals();
});

function initNavigation() {
  const navBtns = document.querySelectorAll('.nav-btn');
  
  navBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const page = this.dataset.page;
      navigateTo(page);
    });
  });
}

function navigateTo(page) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.page === page) {
      btn.classList.add('active');
    }
  });
  
  document.querySelectorAll('.cyber-page').forEach(p => {
    p.classList.remove('active');
  });
  
  const pageId = page + '-page';
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  currentPage = page;
  
  if (page === 'epitaph') {
    startTypingEffect();
  } else {
    stopTypingEffect();
  }
  
  initPetals();
}

function initFamilyTree() {
  const svg = document.getElementById('family-tree-svg');
  renderFamilyTree(svg);
  
  let isDragging = false;
  let startX, startY, startViewX, startViewY;
  const baseWidth = 1100;
  const baseHeight = 800;
  let currentScale = 1;
  let minScale = 0.5;
  let maxScale = 2;
  let viewX = 0;
  let viewY = 0;
  let viewWidth = baseWidth;
  let viewHeight = baseHeight;
  
  let initialPinchDistance = 0;
  let initialScale = 1;
  let initialViewX = 0;
  let initialViewY = 0;
  
  function updateViewBox() {
    svg.setAttribute('viewBox', `${viewX} ${viewY} ${viewWidth} ${viewHeight}`);
  }
  
  function getTouchDistance(touch1, touch2) {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }
  
  svg.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startViewX = viewX;
    startViewY = viewY;
    svg.style.cursor = 'grabbing';
  });
  
  svg.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = (e.clientX - startX) * (viewWidth / svg.clientWidth);
    const dy = (e.clientY - startY) * (viewHeight / svg.clientHeight);
    viewX = startViewX - dx;
    viewY = startViewY - dy;
    updateViewBox();
  });
  
  svg.addEventListener('mouseup', () => {
    isDragging = false;
    svg.style.cursor = 'grab';
  });
  
  svg.addEventListener('mouseleave', () => {
    isDragging = false;
    svg.style.cursor = 'grab';
  });
  
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(minScale, Math.min(maxScale, currentScale * zoomFactor));
    
    if (newScale !== currentScale) {
      const rect = svg.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const scaleChange = newScale / currentScale;
      
      viewX = viewX + (mouseX / svg.clientWidth) * viewWidth * (1 - 1 / scaleChange);
      viewY = viewY + (mouseY / svg.clientHeight) * viewHeight * (1 - 1 / scaleChange);
      viewWidth = baseWidth / newScale;
      viewHeight = baseHeight / newScale;
      currentScale = newScale;
      
      updateViewBox();
    }
  });
  
  svg.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startViewX = viewX;
      startViewY = viewY;
    } else if (e.touches.length === 2) {
      isDragging = false;
      initialPinchDistance = getTouchDistance(e.touches[0], e.touches[1]);
      initialScale = currentScale;
      initialViewX = viewX;
      initialViewY = viewY;
    }
  });
  
  svg.addEventListener('touchmove', (e) => {
    e.preventDefault();
    
    if (e.touches.length === 1 && isDragging) {
      const dx = (e.touches[0].clientX - startX) * (viewWidth / svg.clientWidth);
      const dy = (e.touches[0].clientY - startY) * (viewHeight / svg.clientHeight);
      viewX = startViewX - dx;
      viewY = startViewY - dy;
      updateViewBox();
    } else if (e.touches.length === 2) {
      const currentDistance = getTouchDistance(e.touches[0], e.touches[1]);
      const scaleRatio = currentDistance / initialPinchDistance;
      const newScale = Math.max(minScale, Math.min(maxScale, initialScale * scaleRatio));
      
      if (newScale !== currentScale) {
        const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const rect = svg.getBoundingClientRect();
        const normalizedCenterX = (centerX - rect.left) / svg.clientWidth;
        const normalizedCenterY = (centerY - rect.top) / svg.clientHeight;
        
        const scaleChange = newScale / initialScale;
        
        viewX = initialViewX + normalizedCenterX * (baseWidth / initialScale) * (1 - 1 / scaleChange);
        viewY = initialViewY + normalizedCenterY * (baseHeight / initialScale) * (1 - 1 / scaleChange);
        viewWidth = baseWidth / newScale;
        viewHeight = baseHeight / newScale;
        currentScale = newScale;
        
        updateViewBox();
      }
    }
  });
  
  svg.addEventListener('touchend', () => {
    isDragging = false;
  });
  
  svg.style.cursor = 'grab';
  
  document.querySelector('.close-detail').addEventListener('click', function() {
    document.getElementById('person-detail').classList.add('hidden');
  });
}

function renderFamilyTree(svg) {
  const width = 1100;
  const height = 800;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.innerHTML = '';
  
  const genY = [60, 200, 350, 500];
  const cardWidth = 90;
  const cardHeight = 50;
  const cardGap = 25;
  
  const nodes = [];
  const links = [];
  
  Object.keys(familyTree).forEach((genKey, genIndex) => {
    const generation = familyTree[genKey];
    
    if (genIndex === 0) {
      const totalWidth = generation.length * cardWidth + (generation.length - 1) * cardGap;
      const startX = (width - totalWidth) / 2;
      
      generation.forEach((person, idx) => {
        const x = startX + idx * (cardWidth + cardGap);
        const y = genY[genIndex];
        nodes.push({ ...person, gen: genIndex + 1, x, y, width: cardWidth, height: cardHeight });
      });
    } else if (genIndex === 1) {
      const totalWidth = generation.length * cardWidth + (generation.length - 1) * cardGap;
      const startX = (width - totalWidth) / 2;
      
      generation.forEach((person, idx) => {
        const x = startX + idx * (cardWidth + cardGap);
        const y = genY[genIndex];
        nodes.push({ ...person, gen: genIndex + 1, x, y, width: cardWidth, height: cardHeight });
      });
    } else if (genIndex === 2) {
      const familyGroups = [
        { 
          parents: ['son1', 'wife1'], 
          members: ['grandson1', 'wife4', 'granddaughter1'] 
        },
        { 
          parents: ['son2', 'wife2'], 
          members: ['grandson2', 'wife5', 'granddaughter2'] 
        },
        { 
          parents: ['son3', 'wife3'], 
          members: ['grandson3', 'granddaughter3', 'granddaughter4'] 
        }
      ];
      
      const groupSpacing = 80;
      const totalGroupsWidth = familyGroups.reduce((sum, group) => {
        return sum + group.members.length * cardWidth + (group.members.length - 1) * cardGap;
      }, 0) + (familyGroups.length - 1) * groupSpacing;
      
      let currentX = (width - totalGroupsWidth) / 2;
      
      familyGroups.forEach(group => {
        const members = generation.filter(p => group.members.includes(p.id));
        const parent1Node = nodes.find(n => n.id === group.parents[0]);
        const parent2Node = nodes.find(n => n.id === group.parents[1]);
        
        if (members.length > 0 && parent1Node && parent2Node) {
          const groupWidth = members.length * cardWidth + (members.length - 1) * cardGap;
          const parentsCenter = (parent1Node.x + parent2Node.x + cardWidth) / 2;
          const groupCenterX = currentX + groupWidth / 2;
          const groupStartX = currentX;
          
          members.forEach((member, memberIdx) => {
            const x = groupStartX + memberIdx * (cardWidth + cardGap);
            const y = genY[genIndex];
            nodes.push({ ...member, gen: genIndex + 1, x, y, width: cardWidth, height: cardHeight });
          });
          
          currentX += groupWidth + groupSpacing;
        }
      });
    } else if (genIndex === 3) {
      const parentPairs = [
        { parents: ['grandson1', 'wife4'], children: ['greatgrandson1', 'greatgranddaughter1'] },
        { parents: ['grandson2', 'wife5'], children: ['greatgrandson2'] }
      ];
      
      parentPairs.forEach(pair => {
        const children = generation.filter(p => pair.children.includes(p.id));
        const parent1Node = nodes.find(n => n.id === pair.parents[0]);
        const parent2Node = nodes.find(n => n.id === pair.parents[1]);
        
        if (children.length > 0 && parent1Node && parent2Node) {
          const groupWidth = children.length * cardWidth + (children.length - 1) * cardGap;
          const parentsCenter = (parent1Node.x + parent2Node.x + cardWidth) / 2;
          const groupStartX = parentsCenter - groupWidth / 2;
          
          children.forEach((child, childIdx) => {
            const x = groupStartX + childIdx * (cardWidth + cardGap);
            const y = genY[genIndex];
            nodes.push({ ...child, gen: genIndex + 1, x, y, width: cardWidth, height: cardHeight });
          });
        }
      });
    }
  });
  
  nodes.forEach(node => {
    if (node.parents) {
      const maleParentId = node.parents.find(id => {
        const p = familyTree.generation1?.find(p => p.id === id) || 
                    familyTree.generation2?.find(p => p.id === id) || 
                    familyTree.generation3?.find(p => p.id === id);
        return p && p.gender === 'male';
      });
      const femaleParentId = node.parents.find(id => {
        const p = familyTree.generation1?.find(p => p.id === id) || 
                    familyTree.generation2?.find(p => p.id === id) || 
                    familyTree.generation3?.find(p => p.id === id);
        return p && p.gender === 'female';
      });
      
      const maleParent = nodes.find(n => n.id === maleParentId);
      const femaleParent = nodes.find(n => n.id === femaleParentId);
      
      if (maleParent && femaleParent) {
        const parentsCenterX = (maleParent.x + femaleParent.x + cardWidth) / 2;
        const parentsCenterY = maleParent.y + cardHeight;
        const childCenterX = node.x + cardWidth / 2;
        const childTopY = node.y;
        const midY = (parentsCenterY + childTopY) / 2;
        
        links.push({ 
          type: 'parent-child',
          parentsCenterX, 
          parentsCenterY, 
          childCenterX, 
          childTopY, 
          midY,
          to: node
        });
      }
    }
    
    if (node.spouse) {
      const spouse = nodes.find(n => n.id === node.spouse);
      if (spouse && node.id < spouse.id) {
        links.push({ from: node, to: spouse, type: 'spouse' });
      }
    }
  });
  
  links.forEach(link => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    
    if (link.type === 'spouse') {
      const x1 = link.from.x + link.from.width;
      const y1 = link.from.y + link.from.height / 2;
      const x2 = link.to.x;
      const y2 = link.to.y + link.to.height / 2;
      
      line.setAttribute('d', `M ${x1} ${y1} L ${x2} ${y2}`);
      line.setAttribute('stroke', '#ffffff');
      line.setAttribute('stroke-width', '2');
      line.setAttribute('stroke-dasharray', '5,5');
    } else if (link.type === 'parent-child') {
      line.setAttribute('d', `M ${link.parentsCenterX} ${link.parentsCenterY} L ${link.parentsCenterX} ${link.midY} L ${link.childCenterX} ${link.midY} L ${link.childCenterX} ${link.childTopY}`);
      line.setAttribute('stroke', '#ffffff');
      line.setAttribute('stroke-width', '2');
    }
    
    line.setAttribute('fill', 'none');
    svg.appendChild(line);
  });
  
  nodes.forEach(node => {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', 'tree-node');
    group.setAttribute('data-id', node.id);
    
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', node.x);
    rect.setAttribute('y', node.y);
    rect.setAttribute('width', node.width);
    rect.setAttribute('height', node.height);
    
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', node.x + node.width / 2);
    text.setAttribute('y', node.y + node.height / 2 + 5);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-size', '14px');
    text.textContent = node.name;
    
    group.appendChild(rect);
    group.appendChild(text);
    
    group.addEventListener('click', () => showPersonDetail(node));
    
    svg.appendChild(group);
  });
}

function showPersonDetail(person) {
  const panel = document.getElementById('person-detail');
  const nameEl = panel.querySelector('.detail-name');
  const infoEl = panel.querySelector('.detail-info');
  
  nameEl.textContent = person.name;
  
  let info = '';
  if (person.birth) info += `<p>出生: ${person.birth}</p>`;
  if (person.death) info += `<p>逝世: ${person.death}</p>`;
  info += `<p>性别: ${person.gender === 'male' ? '男' : '女'}</p>`;
  info += `<p>辈分: 第${person.gen}代</p>`;
  
  infoEl.innerHTML = info;
  
  panel.classList.remove('hidden');
}

function initEpitaph() {
  document.getElementById('replay-epitaph').addEventListener('click', startTypingEffect);
}

function startTypingEffect() {
  stopTypingEffect();
  
  const textEl = document.getElementById('epitaph-text');
  textEl.textContent = '';
  
  let index = 0;
  typingInterval = setInterval(() => {
    if (index < epitaph.length) {
      textEl.textContent += epitaph[index];
      index++;
    } else {
      stopTypingEffect();
    }
  }, 150);
}

function stopTypingEffect() {
  if (typingInterval) {
    clearInterval(typingInterval);
    typingInterval = null;
  }
}

function initNameSelection() {
  renderNameCards();
  
  document.getElementById('back-to-selection').addEventListener('click', () => {
    document.getElementById('name-selection').classList.remove('hidden');
    document.getElementById('memorial-animation').classList.add('hidden');
  });
}

function renderNameCards() {
  Object.keys(familyTree).forEach(genKey => {
    const genNum = genKey.replace('generation', '');
    const grid = document.querySelector(`.name-grid[data-gen="${genNum}"]`);
    
    if (grid) {
      grid.innerHTML = '';
      
      const generation = familyTree[genKey];
      const processed = new Set();
      
      generation.forEach(person => {
        if (processed.has(person.id)) return;
        
        if (person.spouse) {
          const spouse = generation.find(p => p.id === person.spouse);
          if (spouse && !processed.has(spouse.id)) {
            const coupleWrapper = document.createElement('div');
            coupleWrapper.className = 'name-couple';
            
            const card1 = document.createElement('div');
            card1.className = `name-card gen${genNum}`;
            card1.textContent = person.name;
            card1.addEventListener('click', () => startMemorial(person));
            
            const card2 = document.createElement('div');
            card2.className = `name-card gen${genNum}`;
            card2.textContent = spouse.name;
            card2.addEventListener('click', () => startMemorial(spouse));
            
            coupleWrapper.appendChild(card1);
            coupleWrapper.appendChild(card2);
            grid.appendChild(coupleWrapper);
            
            processed.add(person.id);
            processed.add(spouse.id);
          } else {
            const card = document.createElement('div');
            card.className = `name-card gen${genNum}`;
            card.textContent = person.name;
            card.addEventListener('click', () => startMemorial(person));
            grid.appendChild(card);
            processed.add(person.id);
          }
        } else {
          const card = document.createElement('div');
          card.className = `name-card gen${genNum}`;
          card.textContent = person.name;
          card.addEventListener('click', () => startMemorial(person));
          grid.appendChild(card);
          processed.add(person.id);
        }
      });
    }
  });
}

function startMemorial(person) {
  document.getElementById('name-selection').classList.add('hidden');
  const animEl = document.getElementById('memorial-animation');
  animEl.classList.remove('hidden');
  
  animEl.querySelector('.memorial-name').textContent = person.name;
  
  initPetals();
}

function initPetals() {
  const canvas = document.getElementById('petals-canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  petals = [];
  
  function createPetal(initialY = null) {
    const colors = ['#ffffff', '#ffffd0', '#fffacd', '#fffaf0'];
    const startFrom = Math.floor(Math.random() * 3);
    
    let x, y, vx, vy;
    
    if (startFrom === 0) {
      x = Math.random() * canvas.width;
      y = initialY !== null ? initialY : -30 - Math.random() * 100;
      vx = (Math.random() - 0.5) * 0.4;
      vy = 0.25 + Math.random() * 0.4;
    } else if (startFrom === 1) {
      x = -30 - Math.random() * 100;
      y = initialY !== null ? initialY : Math.random() * (canvas.height * 0.5);
      vx = 0.2 + Math.random() * 0.4;
      vy = 0.2 + Math.random() * 0.3;
    } else {
      x = canvas.width + 30 + Math.random() * 100;
      y = initialY !== null ? initialY : Math.random() * (canvas.height * 0.5);
      vx = -0.2 - Math.random() * 0.4;
      vy = 0.2 + Math.random() * 0.3;
    }
    
    return {
      x,
      y,
      vx,
      vy,
      size: 12 + Math.random() * 15,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.015,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.015,
      petalType: Math.floor(Math.random() * 3)
    };
  }
  
  for (let i = 0; i < 40; i++) {
    if (i < 20) {
      petals.push(createPetal(Math.random() * canvas.height));
    } else {
      petals.push(createPetal());
    }
  }
  
  function drawPetal(ctx, size, type) {
    ctx.beginPath();
    
    if (type === 0) {
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.7, -size * 0.8, size * 0.9, -size * 0.2, size * 0.3, size * 0.3);
      ctx.bezierCurveTo(0, size * 0.5, -size * 0.3, size * 0.3, -size * 0.9, -size * 0.2);
      ctx.bezierCurveTo(-size * 0.7, -size * 0.8, 0, -size, 0, -size);
    } else if (type === 1) {
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.5, -size * 0.9, size * 0.8, -size * 0.4, size * 0.4, size * 0.2);
      ctx.bezierCurveTo(0, size * 0.4, -size * 0.4, size * 0.2, -size * 0.8, -size * 0.4);
      ctx.bezierCurveTo(-size * 0.5, -size * 0.9, 0, -size, 0, -size);
    } else {
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.8, -size * 0.7, size * 0.6, size * 0.1, size * 0.2, size * 0.4);
      ctx.bezierCurveTo(0, size * 0.6, -size * 0.2, size * 0.4, -size * 0.6, size * 0.1);
      ctx.bezierCurveTo(-size * 0.8, -size * 0.7, 0, -size, 0, -size);
    }
    
    ctx.closePath();
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    petals.forEach((petal, index) => {
      petal.sway += petal.swaySpeed;
      petal.x += Math.sin(petal.sway) * 0.6 + petal.vx;
      petal.y += petal.vy;
      petal.rotation += petal.rotationSpeed;
      
      if (petal.y > canvas.height + 30 || petal.x < -100 || petal.x > canvas.width + 100) {
        petals[index] = createPetal();
      }
      
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rotation);
      
      ctx.globalAlpha = 1;
      ctx.fillStyle = petal.color;
      drawPetal(ctx, petal.size, petal.petalType);
      ctx.fill();
      
      ctx.strokeStyle = petal.color;
      ctx.lineWidth = 2;
      drawPetal(ctx, petal.size, petal.petalType);
      ctx.stroke();
      
      ctx.restore();
    });
    
    animationId = requestAnimationFrame(animate);
  }
  
  animate();
}

function stopPetals() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
}

window.addEventListener('resize', () => {
  const canvas = document.getElementById('petals-canvas');
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});
