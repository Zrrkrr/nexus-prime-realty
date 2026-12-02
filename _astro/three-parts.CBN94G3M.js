import{v as Le,m as bn,n as dn,i as dt,ai as nn,aj as xi,ak as An,C as He,at as wt,B as Pn,Q as ln,g as vt,o as Qe,w as Ye,bg as Lt,bq as Za,aZ as Gt,a$ as ta,ar as It,a7 as ja,V as gt,p as yi,r as na,P as Ni,fU as Dt,b as Je,L as Xt,am as Yt,aK as Pt,b0 as pn,aQ as St,f$ as Qa,fe as Vt,h as Ht,aS as zn,aD as Ut,aR as Ot,k as ht,aU as Fi,f9 as Ja,c as je,E as eo,a3 as mt,be as to,bo as $n,bi as fn,bj as hn,bh as Cn,a5 as tn,D as Bn,cG as no,aT as io,z as Ln,aC as Gn,au as cn,bV as Oi,bB as ro,bC as ao,A as _n,eR as oo,dG as so,eS as co,dH as lo,bD as fo,bE as uo,O as po,bF as ho,bG as mo,bH as _o,bI as go,S as vo,bJ as So,bK as Eo,bl as xo,bs as ia,bt as Hn,a1 as yn,a2 as xn,bu as ra,ay as Bt,bv as Mo,aF as To,ap as Mi,bw as Ao,aq as Ti,aE as Ro,bx as bo,by as Co,aX as Lo,M as Ge,eK as Po,eL as wo,aw as Nn,ax as Do,az as Mn,aP as Kt,ao as Uo,c9 as aa,c8 as oa,c7 as sa,c3 as Vn,bZ as ca,b_ as la,e2 as fa,bf as ua,b$ as Io,c0 as yo,c1 as No,c2 as Fo,a4 as da,c4 as Oo,c5 as Bo,c6 as Go,ca as Zn,cb as jn,cc as Qn,cd as Jn,ce as Bi,cf as Gi,cg as Hi,ch as Vi,ci as ki,cj as Wi,ck as zi,cl as Xi,cm as Ki,J as qi,cn as Yi,co as $i,cp as Zi,cq as ji,cr as Qi,cs as Ji,ct as er,cu as tr,cv as nr,cw as ir,cx as rr,cy as ar,cz as or,cA as sr,cB as cr,cC as lr,f6 as fr,f7 as ur,cD as dr,cE as pr,H as hr,cF as mr,bR as Ho,bS as Vo,bT as ko,bU as Wo,bW as zo,bX as Xo,bY as Ko,bL as qo,bM as _r,bN as Yo,N as Fn,bk as $o,bO as gr,bP as vr,bQ as Sr,aO as pa,g0 as Zo,ad as jo,ag as Qo,g1 as ha,g2 as hi,aH as ma,d as _a,l as Jo,dQ as ga,bd as va,bc as Sa,bb as Ea,ba as xa,b9 as Ma,b8 as Ta,bA as Er,bz as Aa,e as ei,f as ti,cH as es,cI as ts,e8 as xr,g3 as _t,eu as ns,dS as is,g4 as rs,aL as as,aM as os,aN as ss,al as mi,c$ as cs,c_ as ls,cZ as fs,fJ as us,fH as _i,fI as Ra,j as ds,_ as kn,b2 as ba,eg as Ca,aV as Ai,T as ps,a8 as La,eE as Rn,a9 as Wn,Z as yt,q as hs,b3 as ms,bn as Pa,s as _s,fB as gs,ec as vs,aG as wa,as as Ss,aa as ni,y as Es,e_ as xs,fl as Ms,eB as Ts,ew as As,eA as Rs,eW as bs,G as ii,a0 as Cs,fj as Ls,d3 as Ps,dk as ws,em as Ds,en as Da,I as Ua,fP as Mr,eP as Tr,f2 as Ar,ek as Us,dn as Is,ah as ys}from"./three.core.DgJs29Hm.js";import{dv as gp,dy as vp,bm as Sp,t as Ep,e4 as xp,b6 as Mp,eb as Tp,fb as Ap,bp as Rp,fE as bp}from"./three.core.DgJs29Hm.js";function Ia(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Ns(e){const n=new WeakMap;function t(s,c){const l=s.array,h=s.usage,m=l.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,l,h),s.onUploadCallback();let g;if(l instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=e.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=e.SHORT;else if(l instanceof Uint32Array)g=e.UNSIGNED_INT;else if(l instanceof Int32Array)g=e.INT;else if(l instanceof Int8Array)g=e.BYTE;else if(l instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:m}}function i(s,c,l){const h=c.array,m=c.updateRanges;if(e.bindBuffer(l,s),m.length===0)e.bufferSubData(l,0,h);else{m.sort((g,E)=>g.start-E.start);let u=0;for(let g=1;g<m.length;g++){const E=m[u],b=m[g];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++u,m[u]=b)}m.length=u+1;for(let g=0,E=m.length;g<E;g++){const b=m[g];e.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=n.get(s);c&&(e.deleteBuffer(c.buffer),n.delete(s))}function o(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=n.get(s);(!h||h.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=n.get(s);if(l===void 0)n.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:a,remove:r,update:o}}var Fs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Os=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ks=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ws=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ks=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ys=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$s=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zs=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Js=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ec=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ic=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ac=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,oc=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,sc=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dc="gl_FragColor = linearToOutputTexel( gl_FragColor );",pc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_c=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ec=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ac=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Lc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ic=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yc=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Oc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$c=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,el=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,il=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rl=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,al=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ol=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ll=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fl=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ul=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ml=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_l=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vl=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,El=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ml=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Tl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Al=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ll=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wl=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ul=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Il=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fl=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ol=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bl=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wl=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ql=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yl=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$l=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zl=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jl=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ql=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jl=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ef=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,af=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,of=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ff=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,df=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,De={alphahash_fragment:Fs,alphahash_pars_fragment:Os,alphamap_fragment:Bs,alphamap_pars_fragment:Gs,alphatest_fragment:Hs,alphatest_pars_fragment:Vs,aomap_fragment:ks,aomap_pars_fragment:Ws,batching_pars_vertex:zs,batching_vertex:Xs,begin_vertex:Ks,beginnormal_vertex:qs,bsdfs:Ys,iridescence_fragment:$s,bumpmap_pars_fragment:Zs,clipping_planes_fragment:js,clipping_planes_pars_fragment:Qs,clipping_planes_pars_vertex:Js,clipping_planes_vertex:ec,color_fragment:tc,color_pars_fragment:nc,color_pars_vertex:ic,color_vertex:rc,common:ac,cube_uv_reflection_fragment:oc,defaultnormal_vertex:sc,displacementmap_pars_vertex:cc,displacementmap_vertex:lc,emissivemap_fragment:fc,emissivemap_pars_fragment:uc,colorspace_fragment:dc,colorspace_pars_fragment:pc,envmap_fragment:hc,envmap_common_pars_fragment:mc,envmap_pars_fragment:_c,envmap_pars_vertex:gc,envmap_physical_pars_fragment:Lc,envmap_vertex:vc,fog_vertex:Sc,fog_pars_vertex:Ec,fog_fragment:xc,fog_pars_fragment:Mc,gradientmap_pars_fragment:Tc,lightmap_pars_fragment:Ac,lights_lambert_fragment:Rc,lights_lambert_pars_fragment:bc,lights_pars_begin:Cc,lights_toon_fragment:Pc,lights_toon_pars_fragment:wc,lights_phong_fragment:Dc,lights_phong_pars_fragment:Uc,lights_physical_fragment:Ic,lights_physical_pars_fragment:yc,lights_fragment_begin:Nc,lights_fragment_maps:Fc,lights_fragment_end:Oc,logdepthbuf_fragment:Bc,logdepthbuf_pars_fragment:Gc,logdepthbuf_pars_vertex:Hc,logdepthbuf_vertex:Vc,map_fragment:kc,map_pars_fragment:Wc,map_particle_fragment:zc,map_particle_pars_fragment:Xc,metalnessmap_fragment:Kc,metalnessmap_pars_fragment:qc,morphinstance_vertex:Yc,morphcolor_vertex:$c,morphnormal_vertex:Zc,morphtarget_pars_vertex:jc,morphtarget_vertex:Qc,normal_fragment_begin:Jc,normal_fragment_maps:el,normal_pars_fragment:tl,normal_pars_vertex:nl,normal_vertex:il,normalmap_pars_fragment:rl,clearcoat_normal_fragment_begin:al,clearcoat_normal_fragment_maps:ol,clearcoat_pars_fragment:sl,iridescence_pars_fragment:cl,opaque_fragment:ll,packing:fl,premultiplied_alpha_fragment:ul,project_vertex:dl,dithering_fragment:pl,dithering_pars_fragment:hl,roughnessmap_fragment:ml,roughnessmap_pars_fragment:_l,shadowmap_pars_fragment:gl,shadowmap_pars_vertex:vl,shadowmap_vertex:Sl,shadowmask_pars_fragment:El,skinbase_vertex:xl,skinning_pars_vertex:Ml,skinning_vertex:Tl,skinnormal_vertex:Al,specularmap_fragment:Rl,specularmap_pars_fragment:bl,tonemapping_fragment:Cl,tonemapping_pars_fragment:Ll,transmission_fragment:Pl,transmission_pars_fragment:wl,uv_pars_fragment:Dl,uv_pars_vertex:Ul,uv_vertex:Il,worldpos_vertex:yl,background_vert:Nl,background_frag:Fl,backgroundCube_vert:Ol,backgroundCube_frag:Bl,cube_vert:Gl,cube_frag:Hl,depth_vert:Vl,depth_frag:kl,distance_vert:Wl,distance_frag:zl,equirect_vert:Xl,equirect_frag:Kl,linedashed_vert:ql,linedashed_frag:Yl,meshbasic_vert:$l,meshbasic_frag:Zl,meshlambert_vert:jl,meshlambert_frag:Ql,meshmatcap_vert:Jl,meshmatcap_frag:ef,meshnormal_vert:tf,meshnormal_frag:nf,meshphong_vert:rf,meshphong_frag:af,meshphysical_vert:of,meshphysical_frag:sf,meshtoon_vert:cf,meshtoon_frag:lf,points_vert:ff,points_frag:uf,shadow_vert:df,shadow_frag:pf,sprite_vert:hf,sprite_frag:mf},ae={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ct={basic:{uniforms:_t([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:_t([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:_t([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:_t([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:_t([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new He(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:_t([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:_t([ae.points,ae.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:_t([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:_t([ae.common,ae.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:_t([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:_t([ae.sprite,ae.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:_t([ae.common,ae.displacementmap,{referencePosition:{value:new Le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:_t([ae.lights,ae.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Ct.physical={uniforms:_t([Ct.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const Un={r:0,b:0,g:0},jt=new ma,_f=new It;function gf(e,n,t,i,a,r){const o=new He(0);let s=a===!0?0:1,c,l,h=null,m=0,u=null;function g(x){let A=x.isScene===!0?x.background:null;if(A&&A.isTexture){const T=x.backgroundBlurriness>0;A=n.get(A,T)}return A}function E(x){let A=!1;const T=g(x);T===null?p(o,s):T&&T.isColor&&(p(T,1),A=!0);const U=e.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(x,A){const T=g(A);T&&(T.isCubeTexture||T.mapping===zn)?(l===void 0&&(l=new dt(new Pn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:hi(Ct.backgroundCube.uniforms),vertexShader:Ct.backgroundCube.vertexShader,fragmentShader:Ct.backgroundCube.fragmentShader,side:vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(U,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),jt.copy(A.backgroundRotation),jt.x*=-1,jt.y*=-1,jt.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(jt.y*=-1,jt.z*=-1),l.material.uniforms.envMap.value=T,l.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_f.makeRotationFromEuler(jt)),l.material.toneMapped=Je.getTransfer(T.colorSpace)!==je,(h!==T||m!==T.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=T,m=T.version,u=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new dt(new ua(2,2),new Vt({name:"BackgroundMaterial",uniforms:hi(Ct.background.uniforms),vertexShader:Ct.background.vertexShader,fragmentShader:Ct.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Je.getTransfer(T.colorSpace)!==je,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||m!==T.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=T,m=T.version,u=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,A){x.getRGB(Un,ha(e)),t.buffers.color.setClear(Un.r,Un.g,Un.b,A,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,A=1){o.set(x),s=A,p(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(x){s=x,p(o,s)},render:E,addToRenderList:b,dispose:d}}function vf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=u(null);let r=a,o=!1;function s(w,V,z,W,K){let B=!1;const O=m(w,W,z,V);r!==O&&(r=O,l(r.object)),B=g(w,W,z,K),B&&E(w,W,z,K),K!==null&&n.update(K,e.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,T(w,V,z,W),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(K).buffer))}function c(){return e.createVertexArray()}function l(w){return e.bindVertexArray(w)}function h(w){return e.deleteVertexArray(w)}function m(w,V,z,W){const K=W.wireframe===!0;let B=i[V.id];B===void 0&&(B={},i[V.id]=B);const O=w.isInstancedMesh===!0?w.id:0;let ie=B[O];ie===void 0&&(ie={},B[O]=ie);let re=ie[z.id];re===void 0&&(re={},ie[z.id]=re);let Me=re[K];return Me===void 0&&(Me=u(c()),re[K]=Me),Me}function u(w){const V=[],z=[],W=[];for(let K=0;K<t;K++)V[K]=0,z[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:W,object:w,attributes:{},index:null}}function g(w,V,z,W){const K=r.attributes,B=V.attributes;let O=0;const ie=z.getAttributes();for(const re in ie)if(ie[re].location>=0){const Ae=K[re];let he=B[re];if(he===void 0&&(re==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),re==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),Ae===void 0||Ae.attribute!==he||he&&Ae.data!==he.data)return!0;O++}return r.attributesNum!==O||r.index!==W}function E(w,V,z,W){const K={},B=V.attributes;let O=0;const ie=z.getAttributes();for(const re in ie)if(ie[re].location>=0){let Ae=B[re];Ae===void 0&&(re==="instanceMatrix"&&w.instanceMatrix&&(Ae=w.instanceMatrix),re==="instanceColor"&&w.instanceColor&&(Ae=w.instanceColor));const he={};he.attribute=Ae,Ae&&Ae.data&&(he.data=Ae.data),K[re]=he,O++}r.attributes=K,r.attributesNum=O,r.index=W}function b(){const w=r.newAttributes;for(let V=0,z=w.length;V<z;V++)w[V]=0}function p(w){d(w,0)}function d(w,V){const z=r.newAttributes,W=r.enabledAttributes,K=r.attributeDivisors;z[w]=1,W[w]===0&&(e.enableVertexAttribArray(w),W[w]=1),K[w]!==V&&(e.vertexAttribDivisor(w,V),K[w]=V)}function x(){const w=r.newAttributes,V=r.enabledAttributes;for(let z=0,W=V.length;z<W;z++)V[z]!==w[z]&&(e.disableVertexAttribArray(z),V[z]=0)}function A(w,V,z,W,K,B,O){O===!0?e.vertexAttribIPointer(w,V,z,K,B):e.vertexAttribPointer(w,V,z,W,K,B)}function T(w,V,z,W){b();const K=W.attributes,B=z.getAttributes(),O=V.defaultAttributeValues;for(const ie in B){const re=B[ie];if(re.location>=0){let Me=K[ie];if(Me===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor)),Me!==void 0){const Ae=Me.normalized,he=Me.itemSize,Fe=n.get(Me);if(Fe===void 0)continue;const et=Fe.buffer,tt=Fe.type,X=Fe.bytesPerElement,J=tt===e.INT||tt===e.UNSIGNED_INT||Me.gpuType===da;if(Me.isInterleavedBufferAttribute){const ne=Me.data,we=ne.stride,Te=Me.offset;if(ne.isInstancedInterleavedBuffer){for(let be=0;be<re.locationSize;be++)d(re.location+be,ne.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<re.locationSize;be++)p(re.location+be);e.bindBuffer(e.ARRAY_BUFFER,et);for(let be=0;be<re.locationSize;be++)A(re.location+be,he/re.locationSize,tt,Ae,we*X,(Te+he/re.locationSize*be)*X,J)}else{if(Me.isInstancedBufferAttribute){for(let ne=0;ne<re.locationSize;ne++)d(re.location+ne,Me.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ne=0;ne<re.locationSize;ne++)p(re.location+ne);e.bindBuffer(e.ARRAY_BUFFER,et);for(let ne=0;ne<re.locationSize;ne++)A(re.location+ne,he/re.locationSize,tt,Ae,he*X,he/re.locationSize*ne*X,J)}}else if(O!==void 0){const Ae=O[ie];if(Ae!==void 0)switch(Ae.length){case 2:e.vertexAttrib2fv(re.location,Ae);break;case 3:e.vertexAttrib3fv(re.location,Ae);break;case 4:e.vertexAttrib4fv(re.location,Ae);break;default:e.vertexAttrib1fv(re.location,Ae)}}}}x()}function U(){M();for(const w in i){const V=i[w];for(const z in V){const W=V[z];for(const K in W){const B=W[K];for(const O in B)h(B[O].object),delete B[O];delete W[K]}}delete i[w]}}function L(w){if(i[w.id]===void 0)return;const V=i[w.id];for(const z in V){const W=V[z];for(const K in W){const B=W[K];for(const O in B)h(B[O].object),delete B[O];delete W[K]}}delete i[w.id]}function I(w){for(const V in i){const z=i[V];for(const W in z){const K=z[W];if(K[w.id]===void 0)continue;const B=K[w.id];for(const O in B)h(B[O].object),delete B[O];delete K[w.id]}}}function v(w){for(const V in i){const z=i[V],W=w.isInstancedMesh===!0?w.id:0,K=z[W];if(K!==void 0){for(const B in K){const O=K[B];for(const ie in O)h(O[ie].object),delete O[ie];delete K[B]}delete z[W],Object.keys(z).length===0&&delete i[V]}}}function M(){Y(),o=!0,r!==a&&(r=a,l(r.object))}function Y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:M,resetDefaultState:Y,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfObject:v,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:p,disableUnusedAttributes:x}}function Sf(e,n,t){let i;function a(l){i=l}function r(l,h){e.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,m){m!==0&&(e.drawArraysInstanced(i,l,h,m),t.update(h,i,m))}function s(l,h,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,m);let g=0;for(let E=0;E<m;E++)g+=h[E];t.update(g,i,1)}function c(l,h,m,u){if(m===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let E=0;E<l.length;E++)o(l[E],h[E],u[E]);else{g.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,m);let E=0;for(let b=0;b<m;b++)E+=h[b]*u[b];t.update(E,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Ef(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const I=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(I){return!(I!==Ot&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(I){const v=I===Yt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(I!==Lt&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Kt&&!v)}function c(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ye("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),U=e.getParameter(e.MAX_SAMPLES),L=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:T,maxSamples:U,samples:L}}function xf(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new Lo,s=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const g=m.length!==0||u||i!==0||a;return a=u,i=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=h(m,u,0)},this.setState=function(m,u,g){const E=m.clippingPlanes,b=m.clipIntersection,p=m.clipShadows,d=e.get(m);if(!a||E===null||E.length===0||r&&!p)r?h(null):l();else{const x=r?0:i,A=x*4;let T=d.clippingState||null;c.value=T,T=h(E,u,A,g);for(let U=0;U!==A;++U)T[U]=t[U];d.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function h(m,u,g,E){const b=m!==null?m.length:0;let p=null;if(b!==0){if(p=c.value,E!==!0||p===null){const d=g+b*4,x=u.matrixWorldInverse;s.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let A=0,T=g;A!==b;++A,T+=4)o.copy(m[A]).applyMatrix4(x,s),o.normal.toArray(p,T),p[T+3]=o.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,p}}const qt=4,Rr=[.125,.215,.35,.446,.526,.582],en=20,Mf=256,gn=new xi,br=new He;let ri=null,ai=0,oi=0,si=!1;const Tf=new Le;class Cr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:s=Tf}=r;ri=this._renderer.getRenderTarget(),ai=this._renderer.getActiveCubeFace(),oi=this._renderer.getActiveMipmapLevel(),si=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,i,a,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(ri,ai,oi),this._renderer.xr.enabled=si,n.scissorTest=!1,on(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===bn||n.mapping===dn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),ri=this._renderer.getRenderTarget(),ai=this._renderer.getActiveCubeFace(),oi=this._renderer.getActiveMipmapLevel(),si=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:Yt,format:Ot,colorSpace:St,depthBuffer:!1},a=Lr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lr(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Af(r)),this._blurMaterial=bf(r,n,t),this._ggxMaterial=Rf(r,n,t)}return a}_compileMaterial(n){const t=new dt(new nn,n);this._renderer.compile(t,gn)}_sceneToCubeUV(n,t,i,a,r){const c=new An(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,g=m.toneMapping;m.getClearColor(br),m.toneMapping=wt,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(a),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new Pn,new ln({name:"PMREM.Background",side:vt,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,p=b.material;let d=!1;const x=n.background;x?x.isColor&&(p.color.copy(x),n.background=null,d=!0):(p.color.copy(br),d=!0);for(let A=0;A<6;A++){const T=A%3;T===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):T===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));const U=this._cubeSize;on(a,T*U,A>2?U:0,U,U),m.setRenderTarget(a),d&&m.render(b,c),m.render(n,c)}m.toneMapping=g,m.autoClear=u,n.background=x}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===bn||n.mapping===dn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=wr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pr());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const s=r.uniforms;s.envMap.value=n;const c=this._cubeSize;on(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,gn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,s=this._lodMeshes[i];s.material=o;const c=o.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),m=Math.sqrt(l*l-h*h),u=0+l*1.25,g=m*u,{_lodMax:E}=this,b=this._sizeLods[i],p=3*b*(i>E-qt?i-E+qt:0),d=4*(this._cubeSize-b);c.envMap.value=n.texture,c.roughness.value=g,c.mipInt.value=E-t,on(r,p,d,3*b,2*b),a.setRenderTarget(r),a.render(s,gn),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=E-i,on(n,p,d,3*b,2*b),a.setRenderTarget(n),a.render(s,gn)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,s){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");const h=3,m=this._lodMeshes[a];m.material=l;const u=l.uniforms,g=this._sizeLods[i]-1,E=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*en-1),b=r/E,p=isFinite(r)?1+Math.floor(h*b):en;p>en&&Ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${en}`);const d=[];let x=0;for(let I=0;I<en;++I){const v=I/b,M=Math.exp(-v*v/2);d.push(M),I===0?x+=M:I<p&&(x+=2*M)}for(let I=0;I<d.length;I++)d[I]=d[I]/x;u.envMap.value=n.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=o==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:A}=this;u.dTheta.value=E,u.mipInt.value=A-i;const T=this._sizeLods[a],U=3*T*(a>A-qt?a-A+qt:0),L=4*(this._cubeSize-T);on(t,U,L,3*T,2*T),c.setRenderTarget(t),c.render(m,gn)}}function Af(e){const n=[],t=[],i=[];let a=e;const r=e-qt+1+Rr.length;for(let o=0;o<r;o++){const s=Math.pow(2,a);n.push(s);let c=1/s;o>e-qt?c=Rr[o-e+qt-1]:o===0&&(c=0),t.push(c);const l=1/(s-2),h=-l,m=1+l,u=[h,h,m,h,m,m,h,h,m,m,h,m],g=6,E=6,b=3,p=2,d=1,x=new Float32Array(b*E*g),A=new Float32Array(p*E*g),T=new Float32Array(d*E*g);for(let L=0;L<g;L++){const I=L%3*2/3-1,v=L>2?0:-1,M=[I,v,0,I+2/3,v,0,I+2/3,v+1,0,I,v,0,I+2/3,v+1,0,I,v+1,0];x.set(M,b*E*L),A.set(u,p*E*L);const Y=[L,L,L,L,L,L];T.set(Y,d*E*L)}const U=new nn;U.setAttribute("position",new Ut(x,b)),U.setAttribute("uv",new Ut(A,p)),U.setAttribute("faceIndex",new Ut(T,d)),i.push(new dt(U,null)),a>qt&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function Lr(e,n,t){const i=new Dt(e,n,t);return i.texture.mapping=zn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function on(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function Rf(e,n,t){return new Vt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Mf,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function bf(e,n,t){const i=new Float32Array(en),a=new Le(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:en,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function Pr(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function wr(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function Xn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class ya extends Dt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new _a(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Pn(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:hi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vt,blending:Ht});r.uniforms.tEquirect.value=t;const o=new dt(a,r),s=t.minFilter;return t.minFilter===Xt&&(t.minFilter=ht),new Jo(1,10,this).update(n,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function Cf(e){let n=new WeakMap,t=new WeakMap,i=null;function a(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){const g=u.mapping;if(g===ei||g===ti)if(n.has(u)){const E=n.get(u).texture;return s(E,u.mapping)}else{const E=u.image;if(E&&E.height>0){const b=new ya(E.height);return b.fromEquirectangularTexture(e,u),n.set(u,b),u.addEventListener("dispose",l),s(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){const g=u.mapping,E=g===ei||g===ti,b=g===bn||g===dn;if(E||b){let p=t.get(u);const d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Cr(e)),p=E?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const x=u.image;return E&&x&&x.height>0||b&&x&&c(x)?(i===null&&(i=new Cr(e)),p=E?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function s(u,g){return g===ei?u.mapping=bn:g===ti&&(u.mapping=dn),u}function c(u){let g=0;const E=6;for(let b=0;b<E;b++)u[b]!==void 0&&g++;return g===E}function l(u){const g=u.target;g.removeEventListener("dispose",l);const E=n.get(g);E!==void 0&&(n.delete(g),E.dispose())}function h(u){const g=u.target;g.removeEventListener("dispose",h);const E=t.get(g);E!==void 0&&(t.delete(g),E.dispose())}function m(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:m}}function Lf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&na("WebGLRenderer: "+i+" extension not supported."),a}}}function Pf(e,n,t,i){const a={},r=new WeakMap;function o(m){const u=m.target;u.index!==null&&n.remove(u.index);for(const E in u.attributes)n.remove(u.attributes[E]);u.removeEventListener("dispose",o),delete a[u.id];const g=r.get(u);g&&(n.remove(g),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(m,u){return a[u.id]===!0||(u.addEventListener("dispose",o),a[u.id]=!0,t.memory.geometries++),u}function c(m){const u=m.attributes;for(const g in u)n.update(u[g],e.ARRAY_BUFFER)}function l(m){const u=[],g=m.index,E=m.attributes.position;let b=0;if(E===void 0)return;if(g!==null){const x=g.array;b=g.version;for(let A=0,T=x.length;A<T;A+=3){const U=x[A+0],L=x[A+1],I=x[A+2];u.push(U,L,L,I,I,U)}}else{const x=E.array;b=E.version;for(let A=0,T=x.length/3-1;A<T;A+=3){const U=A+0,L=A+1,I=A+2;u.push(U,L,L,I,I,U)}}const p=new(E.count>=65535?es:ts)(u,1);p.version=b;const d=r.get(m);d&&n.remove(d),r.set(m,p)}function h(m){const u=r.get(m);if(u){const g=m.index;g!==null&&u.version<g.version&&l(m)}else l(m);return r.get(m)}return{get:s,update:c,getWireframeAttribute:h}}function wf(e,n,t){let i;function a(u){i=u}let r,o;function s(u){r=u.type,o=u.bytesPerElement}function c(u,g){e.drawElements(i,g,r,u*o),t.update(g,i,1)}function l(u,g,E){E!==0&&(e.drawElementsInstanced(i,g,r,u*o,E),t.update(g,i,E))}function h(u,g,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,u,0,E);let p=0;for(let d=0;d<E;d++)p+=g[d];t.update(p,i,1)}function m(u,g,E,b){if(E===0)return;const p=n.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)l(u[d]/o,g[d],b[d]);else{p.multiDrawElementsInstancedWEBGL(i,g,0,r,u,0,b,0,E);let d=0;for(let x=0;x<E;x++)d+=g[x]*b[x];t.update(d,i,1)}}this.setMode=a,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Df(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Uf(e,n,t){const i=new WeakMap,a=new gt;function r(o,s,c){const l=o.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,m=h!==void 0?h.length:0;let u=i.get(s);if(u===void 0||u.count!==m){let M=function(){I.dispose(),i.delete(s),s.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const g=s.morphAttributes.position!==void 0,E=s.morphAttributes.normal!==void 0,b=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],d=s.morphAttributes.normal||[],x=s.morphAttributes.color||[];let A=0;g===!0&&(A=1),E===!0&&(A=2),b===!0&&(A=3);let T=s.attributes.position.count*A,U=1;T>n.maxTextureSize&&(U=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const L=new Float32Array(T*U*4*m),I=new pa(L,T,U,m);I.type=Kt,I.needsUpdate=!0;const v=A*4;for(let Y=0;Y<m;Y++){const w=p[Y],V=d[Y],z=x[Y],W=T*U*4*Y;for(let K=0;K<w.count;K++){const B=K*v;g===!0&&(a.fromBufferAttribute(w,K),L[W+B+0]=a.x,L[W+B+1]=a.y,L[W+B+2]=a.z,L[W+B+3]=0),E===!0&&(a.fromBufferAttribute(V,K),L[W+B+4]=a.x,L[W+B+5]=a.y,L[W+B+6]=a.z,L[W+B+7]=0),b===!0&&(a.fromBufferAttribute(z,K),L[W+B+8]=a.x,L[W+B+9]=a.y,L[W+B+10]=a.z,L[W+B+11]=z.itemSize===4?a.w:1)}}u={count:m,texture:I,size:new mt(T,U)},i.set(s,u),s.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let g=0;for(let b=0;b<l.length;b++)g+=l[b];const E=s.morphTargetsRelative?1:1-g;c.getUniforms().setValue(e,"morphTargetBaseInfluence",E),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function If(e,n,t,i,a){let r=new WeakMap;function o(l){const h=a.render.frame,m=l.geometry,u=n.get(l,m);if(r.get(u)!==h&&(n.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function s(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:s}}const yf={[Ta]:"LINEAR_TONE_MAPPING",[Ma]:"REINHARD_TONE_MAPPING",[xa]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[Sa]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[ga]:"CUSTOM_TONE_MAPPING"};function Nf(e,n,t,i,a){const r=new Dt(n,t,{type:e,depthBuffer:i,stencilBuffer:a}),o=new Dt(n,t,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),s=new nn;s.setAttribute("position",new Fi([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute("uv",new Fi([0,2,0,0,2,0],2));const c=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new dt(s,c),h=new xi(-1,1,1,-1,0,1);let m=null,u=null,g=!1,E,b=null,p=[],d=!1;this.setSize=function(x,A){r.setSize(x,A),o.setSize(x,A);for(let T=0;T<p.length;T++){const U=p[T];U.setSize&&U.setSize(x,A)}},this.setEffects=function(x){p=x,d=p.length>0&&p[0].isRenderPass===!0;const A=r.width,T=r.height;for(let U=0;U<p.length;U++){const L=p[U];L.setSize&&L.setSize(A,T)}},this.begin=function(x,A){if(g||x.toneMapping===wt&&p.length===0)return!1;if(b=A,A!==null){const T=A.width,U=A.height;(r.width!==T||r.height!==U)&&this.setSize(T,U)}return d===!1&&x.setRenderTarget(r),E=x.toneMapping,x.toneMapping=wt,!0},this.hasRenderPass=function(){return d},this.end=function(x,A){x.toneMapping=E,g=!0;let T=r,U=o;for(let L=0;L<p.length;L++){const I=p[L];if(I.enabled!==!1&&(I.render(x,U,T,A),I.needsSwap!==!1)){const v=T;T=U,U=v}}if(m!==x.outputColorSpace||u!==x.toneMapping){m=x.outputColorSpace,u=x.toneMapping,c.defines={},Je.getTransfer(m)===je&&(c.defines.SRGB_TRANSFER="");const L=yf[u];L&&(c.defines[L]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=T.texture,x.setRenderTarget(b),x.render(l,h),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o.dispose(),s.dispose(),c.dispose()}}const Na=new mi,gi=new Bn(1,1),Fa=new pa,Oa=new is,Ba=new _a,Dr=[],Ur=[],Ir=new Float32Array(16),yr=new Float32Array(9),Nr=new Float32Array(4);function mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=Dr[a];if(r===void 0&&(r=new Float32Array(a),Dr[a]=r),n!==0){i.toArray(r,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(r,s)}return r}function st(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Kn(e,n){let t=Ur[n];t===void 0&&(t=new Int32Array(n),Ur[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ff(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Of(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function Bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(st(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function Gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function Hf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;Nr.set(i),e.uniformMatrix2fv(this.addr,!1,Nr),ct(t,i)}}function Vf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;yr.set(i),e.uniformMatrix3fv(this.addr,!1,yr),ct(t,i)}}function kf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;Ir.set(i),e.uniformMatrix4fv(this.addr,!1,Ir),ct(t,i)}}function Wf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function Xf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function Kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function qf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function $f(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function Zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function jf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(gi.compareFunction=t.isReversedDepthBuffer()?Mi:Ti,r=gi):r=Na,t.setTexture2D(n||r,a)}function Qf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Oa,a)}function Jf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||Ba,a)}function eu(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Fa,a)}function tu(e){switch(e){case 5126:return Ff;case 35664:return Of;case 35665:return Bf;case 35666:return Gf;case 35674:return Hf;case 35675:return Vf;case 35676:return kf;case 5124:case 35670:return Wf;case 35667:case 35671:return zf;case 35668:case 35672:return Xf;case 35669:case 35673:return Kf;case 5125:return qf;case 36294:return Yf;case 36295:return $f;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return Qf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return eu}}function nu(e,n){e.uniform1fv(this.addr,n)}function iu(e,n){const t=mn(n,this.size,2);e.uniform2fv(this.addr,t)}function ru(e,n){const t=mn(n,this.size,3);e.uniform3fv(this.addr,t)}function au(e,n){const t=mn(n,this.size,4);e.uniform4fv(this.addr,t)}function ou(e,n){const t=mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function su(e,n){const t=mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function cu(e,n){const t=mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function lu(e,n){e.uniform1iv(this.addr,n)}function fu(e,n){e.uniform2iv(this.addr,n)}function uu(e,n){e.uniform3iv(this.addr,n)}function du(e,n){e.uniform4iv(this.addr,n)}function pu(e,n){e.uniform1uiv(this.addr,n)}function hu(e,n){e.uniform2uiv(this.addr,n)}function mu(e,n){e.uniform3uiv(this.addr,n)}function _u(e,n){e.uniform4uiv(this.addr,n)}function gu(e,n,t){const i=this.cache,a=n.length,r=Kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=gi:o=Na;for(let s=0;s!==a;++s)t.setTexture2D(n[s]||o,r[s])}function vu(e,n,t){const i=this.cache,a=n.length,r=Kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||Oa,r[o])}function Su(e,n,t){const i=this.cache,a=n.length,r=Kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||Ba,r[o])}function Eu(e,n,t){const i=this.cache,a=n.length,r=Kn(t,a);st(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||Fa,r[o])}function xu(e){switch(e){case 5126:return nu;case 35664:return iu;case 35665:return ru;case 35666:return au;case 35674:return ou;case 35675:return su;case 35676:return cu;case 5124:case 35670:return lu;case 35667:case 35671:return fu;case 35668:case 35672:return uu;case 35669:case 35673:return du;case 5125:return pu;case 36294:return hu;case 36295:return mu;case 36296:return _u;case 35678:case 36198:case 36298:case 36306:case 35682:return gu;case 35679:case 36299:case 36307:return vu;case 35680:case 36300:case 36308:case 36293:return Su;case 36289:case 36303:case 36311:case 36292:return Eu}}class Mu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tu(t.type)}}class Tu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xu(t.type)}}class Au{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const s=a[r];s.setValue(n,t[s.id],i)}}}const ci=/(\w+)(\])?(\[|\.)?/g;function Fr(e,n){e.seq.push(n),e.map[n.id]=n}function Ru(e,n,t){const i=e.name,a=i.length;for(ci.lastIndex=0;;){const r=ci.exec(i),o=ci.lastIndex;let s=r[1];const c=r[2]==="]",l=r[3];if(c&&(s=s|0),l===void 0||l==="["&&o+2===a){Fr(t,l===void 0?new Mu(s,e,n):new Tu(s,e,n));break}else{let m=t.map[s];m===void 0&&(m=new Au(s),Fr(t,m)),t=m}}}class On{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=n.getActiveUniform(t,o),c=n.getUniformLocation(t,s.name);Ru(s,c,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const s=t[r],c=i[s.id];c.needsUpdate!==!1&&s.setValue(n,c.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function Or(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const bu=37297;let Cu=0;function Lu(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const Br=new Ge;function Pu(e){Je._getMatrix(Br,Je.workingColorSpace,e);const n=`mat3( ${Br.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(e)){case Aa:return[n,"LinearTransferOETF"];case je:return[n,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Gr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Lu(e.getShaderSource(n),s)}else return r}function wu(e,n){const t=Pu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Du={[Ta]:"Linear",[Ma]:"Reinhard",[xa]:"Cineon",[Ea]:"ACESFilmic",[Sa]:"AgX",[va]:"Neutral",[ga]:"Custom"};function Uu(e,n){const t=Du[n];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const In=new Le;function Iu(){Je.getLuminanceCoefficients(In);const e=In.x.toFixed(4),n=In.y.toFixed(4),t=In.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tn).join(`
`)}function Nu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Fu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function Tn(e){return e!==""}function Hr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Vr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Ou=/^[ \t]*#include +<([\w\d./]+)>/gm;function vi(e){return e.replace(Ou,Gu)}const Bu=new Map;function Gu(e,n){let t=De[n];if(t===void 0){const i=Bu.get(n);if(i!==void 0)t=De[i],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return vi(t)}const Hu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kr(e){return e.replace(Hu,Vu)}function Vu(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Wr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const ku={[Nn]:"SHADOWMAP_TYPE_PCF",[Mn]:"SHADOWMAP_TYPE_VSM"};function Wu(e){return ku[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zu={[bn]:"ENVMAP_TYPE_CUBE",[dn]:"ENVMAP_TYPE_CUBE",[zn]:"ENVMAP_TYPE_CUBE_UV"};function Xu(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":zu[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ku={[dn]:"ENVMAP_MODE_REFRACTION"};function qu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ku[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Yu={[ss]:"ENVMAP_BLENDING_MULTIPLY",[os]:"ENVMAP_BLENDING_MIX",[as]:"ENVMAP_BLENDING_ADD"};function $u(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Yu[e.combine]||"ENVMAP_BLENDING_NONE"}function Zu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ju(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,s=t.fragmentShader;const c=Wu(t),l=Xu(t),h=qu(t),m=$u(t),u=Zu(t),g=yu(t),E=Nu(r),b=a.createProgram();let p,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Tn).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Tn).join(`
`),d.length>0&&(d+=`
`)):(p=[Wr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tn).join(`
`),d=[Wr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wt?"#define TONE_MAPPING":"",t.toneMapping!==wt?De.tonemapping_pars_fragment:"",t.toneMapping!==wt?Uu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,wu("linearToOutputTexel",t.outputColorSpace),Iu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tn).join(`
`)),o=vi(o),o=Hr(o,t),o=Vr(o,t),s=vi(s),s=Hr(s,t),s=Vr(s,t),o=kr(o),s=kr(s),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===xr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const A=x+p+o,T=x+d+s,U=Or(a,a.VERTEX_SHADER,A),L=Or(a,a.FRAGMENT_SHADER,T);a.attachShader(b,U),a.attachShader(b,L),t.index0AttributeName!==void 0?a.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function I(w){if(e.debug.checkShaderErrors){const V=a.getProgramInfoLog(b)||"",z=a.getShaderInfoLog(U)||"",W=a.getShaderInfoLog(L)||"",K=V.trim(),B=z.trim(),O=W.trim();let ie=!0,re=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(ie=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,b,U,L);else{const Me=Gr(a,U,"vertex"),Ae=Gr(a,L,"fragment");Qe("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+K+`
`+Me+`
`+Ae)}else K!==""?Ye("WebGLProgram: Program Info Log:",K):(B===""||O==="")&&(re=!1);re&&(w.diagnostics={runnable:ie,programLog:K,vertexShader:{log:B,prefix:p},fragmentShader:{log:O,prefix:d}})}a.deleteShader(U),a.deleteShader(L),v=new On(a,b),M=Fu(a,b)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=a.getProgramParameter(b,bu)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cu++,this.cacheKey=n,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=L,this}let Qu=0;class Ju{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new ed(n),t.set(n,i)),i}}class ed{constructor(n){this.id=Qu++,this.code=n,this.usedTimes=0}}function td(e,n,t,i,a,r){const o=new ns,s=new Ju,c=new Set,l=[],h=new Map,m=i.logarithmicDepthBuffer;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(v){return c.add(v),v===0?"uv":`uv${v}`}function b(v,M,Y,w,V){const z=w.fog,W=V.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=n.get(v.envMap||K,B),ie=O&&O.mapping===zn?O.image.height:null,re=g[v.type];v.precision!==null&&(u=i.getMaxPrecision(v.precision),u!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const Me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ae=Me!==void 0?Me.length:0;let he=0;W.morphAttributes.position!==void 0&&(he=1),W.morphAttributes.normal!==void 0&&(he=2),W.morphAttributes.color!==void 0&&(he=3);let Fe,et,tt,X;if(re){const We=Ct[re];Fe=We.vertexShader,et=We.fragmentShader}else Fe=v.vertexShader,et=v.fragmentShader,s.update(v),tt=s.getVertexShaderID(v),X=s.getFragmentShaderID(v);const J=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),we=V.isInstancedMesh===!0,Te=V.isBatchedMesh===!0,be=!!v.map,lt=!!v.matcap,Oe=!!O,ke=!!v.aoMap,Ke=!!v.lightMap,Ue=!!v.bumpMap,it=!!v.normalMap,R=!!v.displacementMap,ot=!!v.emissiveMap,Ve=!!v.metalnessMap,$e=!!v.roughnessMap,ge=v.anisotropy>0,S=v.clearcoat>0,f=v.dispersion>0,P=v.iridescence>0,k=v.sheen>0,q=v.transmission>0,H=ge&&!!v.anisotropyMap,ue=S&&!!v.clearcoatMap,ee=S&&!!v.clearcoatNormalMap,xe=S&&!!v.clearcoatRoughnessMap,Re=P&&!!v.iridescenceMap,$=P&&!!v.iridescenceThicknessMap,j=k&&!!v.sheenColorMap,de=k&&!!v.sheenRoughnessMap,me=!!v.specularMap,ce=!!v.specularColorMap,Ie=!!v.specularIntensityMap,C=q&&!!v.transmissionMap,te=q&&!!v.thicknessMap,Q=!!v.gradientMap,fe=!!v.alphaMap,Z=v.alphaTest>0,G=!!v.alphaHash,pe=!!v.extensions;let Ce=wt;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=e.toneMapping);const Ze={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:et,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:X,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Te,batchingColor:Te&&V._colorsTexture!==null,instancing:we,instancingColor:we&&V.instanceColor!==null,instancingMorph:we&&V.morphTexture!==null,outputColorSpace:J===null?e.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:St,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:lt,envMap:Oe,envMapMode:Oe&&O.mapping,envMapCubeUVHeight:ie,aoMap:ke,lightMap:Ke,bumpMap:Ue,normalMap:it,displacementMap:R,emissiveMap:ot,normalMapObjectSpace:it&&v.normalMapType===Qo,normalMapTangentSpace:it&&v.normalMapType===jo,metalnessMap:Ve,roughnessMap:$e,anisotropy:ge,anisotropyMap:H,clearcoat:S,clearcoatMap:ue,clearcoatNormalMap:ee,clearcoatRoughnessMap:xe,dispersion:f,iridescence:P,iridescenceMap:Re,iridescenceThicknessMap:$,sheen:k,sheenColorMap:j,sheenRoughnessMap:de,specularMap:me,specularColorMap:ce,specularIntensityMap:Ie,transmission:q,transmissionMap:C,thicknessMap:te,gradientMap:Q,opaque:v.transparent===!1&&v.blending===Fn&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:Z,alphaHash:G,combine:v.combine,mapUv:be&&E(v.map.channel),aoMapUv:ke&&E(v.aoMap.channel),lightMapUv:Ke&&E(v.lightMap.channel),bumpMapUv:Ue&&E(v.bumpMap.channel),normalMapUv:it&&E(v.normalMap.channel),displacementMapUv:R&&E(v.displacementMap.channel),emissiveMapUv:ot&&E(v.emissiveMap.channel),metalnessMapUv:Ve&&E(v.metalnessMap.channel),roughnessMapUv:$e&&E(v.roughnessMap.channel),anisotropyMapUv:H&&E(v.anisotropyMap.channel),clearcoatMapUv:ue&&E(v.clearcoatMap.channel),clearcoatNormalMapUv:ee&&E(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&E(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&E(v.iridescenceMap.channel),iridescenceThicknessMapUv:$&&E(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&E(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&E(v.sheenRoughnessMap.channel),specularMapUv:me&&E(v.specularMap.channel),specularColorMapUv:ce&&E(v.specularColorMap.channel),specularIntensityMapUv:Ie&&E(v.specularIntensityMap.channel),transmissionMapUv:C&&E(v.transmissionMap.channel),thicknessMapUv:te&&E(v.thicknessMap.channel),alphaMapUv:fe&&E(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(it||ge),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(be||fe),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&it===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ne,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:he,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&Y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ce,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===je,decodeVideoTextureEmissive:ot&&v.emissiveMap.isVideoTexture===!0&&Je.getTransfer(v.emissiveMap.colorSpace)===je,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pt,flipSided:v.side===vt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&v.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function p(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const Y in v.defines)M.push(Y),M.push(v.defines[Y]);return v.isRawShaderMaterial===!1&&(d(M,v),x(M,v),M.push(e.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function d(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function x(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),v.push(o.mask)}function A(v){const M=g[v.type];let Y;if(M){const w=Ct[M];Y=Zo.clone(w.uniforms)}else Y=v.uniforms;return Y}function T(v,M){let Y=h.get(M);return Y!==void 0?++Y.usedTimes:(Y=new ju(e,M,v,a),l.push(Y),h.set(M,Y)),Y}function U(v){if(--v.usedTimes===0){const M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function L(v){s.remove(v)}function I(){s.dispose()}return{getParameters:b,getProgramCacheKey:p,getUniforms:A,acquireProgram:T,releaseProgram:U,releaseShaderCache:L,programs:l,dispose:I}}function nd(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function a(o,s,c){e.get(o)[s]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function id(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function zr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Xr(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function s(u,g,E,b,p,d){let x=e[n];return x===void 0?(x={id:u.id,object:u,geometry:g,material:E,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:d},e[n]=x):(x.id=u.id,x.object=u,x.geometry=g,x.material=E,x.materialVariant=o(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=p,x.group=d),n++,x}function c(u,g,E,b,p,d){const x=s(u,g,E,b,p,d);E.transmission>0?i.push(x):E.transparent===!0?a.push(x):t.push(x)}function l(u,g,E,b,p,d){const x=s(u,g,E,b,p,d);E.transmission>0?i.unshift(x):E.transparent===!0?a.unshift(x):t.unshift(x)}function h(u,g){t.length>1&&t.sort(u||id),i.length>1&&i.sort(g||zr),a.length>1&&a.sort(g||zr)}function m(){for(let u=n,g=e.length;u<g;u++){const E=e[u];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:c,unshift:l,finish:m,sort:h}}function rd(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Xr,e.set(i,[o])):a>=r.length?(o=new Xr,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function ad(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Le,color:new He};break;case"SpotLight":t={position:new Le,direction:new Le,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Le,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Le,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new Le,halfWidth:new Le,halfHeight:new Le};break}return e[n.id]=t,t}}}function od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let sd=0;function cd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function ld(e){const n=new ad,t=od(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Le);const a=new Le,r=new It,o=new It;function s(l){let h=0,m=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let g=0,E=0,b=0,p=0,d=0,x=0,A=0,T=0,U=0,L=0,I=0;l.sort(cd);for(let M=0,Y=l.length;M<Y;M++){const w=l[M],V=w.color,z=w.intensity,W=w.distance;let K=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Ln?K=w.shadow.map.texture:K=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=V.r*z,m+=V.g*z,u+=V.b*z;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],z);I++}else if(w.isDirectionalLight){const B=n.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const O=w.shadow,ie=t.get(w);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=K,i.directionalShadowMatrix[g]=w.shadow.matrix,x++}i.directional[g]=B,g++}else if(w.isSpotLight){const B=n.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(V).multiplyScalar(z),B.distance=W,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[b]=B;const O=w.shadow;if(w.map&&(i.spotLightMap[U]=w.map,U++,O.updateMatrices(w),w.castShadow&&L++),i.spotLightMatrix[b]=O.matrix,w.castShadow){const ie=t.get(w);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,i.spotShadow[b]=ie,i.spotShadowMap[b]=K,T++}b++}else if(w.isRectAreaLight){const B=n.get(w);B.color.copy(V).multiplyScalar(z),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=B,p++}else if(w.isPointLight){const B=n.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const O=w.shadow,ie=t.get(w);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,ie.shadowCameraNear=O.camera.near,ie.shadowCameraFar=O.camera.far,i.pointShadow[E]=ie,i.pointShadowMap[E]=K,i.pointShadowMatrix[E]=w.shadow.matrix,A++}i.point[E]=B,E++}else if(w.isHemisphereLight){const B=n.get(w);B.skyColor.copy(w.color).multiplyScalar(z),B.groundColor.copy(w.groundColor).multiplyScalar(z),i.hemi[d]=B,d++}}p>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=u;const v=i.hash;(v.directionalLength!==g||v.pointLength!==E||v.spotLength!==b||v.rectAreaLength!==p||v.hemiLength!==d||v.numDirectionalShadows!==x||v.numPointShadows!==A||v.numSpotShadows!==T||v.numSpotMaps!==U||v.numLightProbes!==I)&&(i.directional.length=g,i.spot.length=b,i.rectArea.length=p,i.point.length=E,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=T+U-L,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=I,v.directionalLength=g,v.pointLength=E,v.spotLength=b,v.rectAreaLength=p,v.hemiLength=d,v.numDirectionalShadows=x,v.numPointShadows=A,v.numSpotShadows=T,v.numSpotMaps=U,v.numLightProbes=I,i.version=sd++)}function c(l,h){let m=0,u=0,g=0,E=0,b=0;const p=h.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const A=l[d];if(A.isDirectionalLight){const T=i.directional[m];T.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(p),m++}else if(A.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(p),g++}else if(A.isRectAreaLight){const T=i.rectArea[E];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(A.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),E++}else if(A.isPointLight){const T=i.point[u];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),u++}else if(A.isHemisphereLight){const T=i.hemi[b];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(p),b++}}}return{setup:s,setupView:c,state:i}}function Kr(e){const n=new ld(e),t=[],i=[];function a(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function s(){n.setup(t)}function c(h){n.setupView(t,h)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:o}}function fd(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let s;return o===void 0?(s=new Kr(e),n.set(a,[s])):r>=o.length?(s=new Kr(e),o.push(s)):s=o[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const ud=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pd=[new Le(1,0,0),new Le(-1,0,0),new Le(0,1,0),new Le(0,-1,0),new Le(0,0,1),new Le(0,0,-1)],hd=[new Le(0,-1,0),new Le(0,-1,0),new Le(0,0,1),new Le(0,0,-1),new Le(0,-1,0),new Le(0,-1,0)],qr=new It,vn=new Le,li=new Le;function md(e,n,t){let i=new ta;const a=new mt,r=new mt,o=new gt,s=new Po,c=new wo,l={},h=t.maxTextureSize,m={[pn]:vt,[vt]:pn,[Pt]:Pt},u=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:ud,fragmentShader:dd}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const E=new nn;E.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new dt(E,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nn;let d=this.type;this.render=function(L,I,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===Do&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Nn);const M=e.getRenderTarget(),Y=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),V=e.state;V.setBlending(Ht),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=d!==this.type;z&&I.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(K=>K.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,K=L.length;W<K;W++){const B=L[W],O=B.shadow;if(O===void 0){Ye("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);const ie=O.getFrameExtents();a.multiply(ie),r.copy(O.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/ie.x),a.x=r.x*ie.x,O.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/ie.y),a.y=r.y*ie.y,O.mapSize.y=r.y));const re=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=re,O.map===null||z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Mn){if(B.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dt(a.x,a.y,{format:Ln,type:Yt,minFilter:ht,magFilter:ht,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Bn(a.x,a.y,Kt),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=hn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bt,O.map.depthTexture.magFilter=Bt}else B.isPointLight?(O.map=new ya(a.x),O.map.depthTexture=new Uo(a.x,tn)):(O.map=new Dt(a.x,a.y),O.map.depthTexture=new Bn(a.x,a.y,tn)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=hn,this.type===Nn?(O.map.depthTexture.compareFunction=re?Mi:Ti,O.map.depthTexture.minFilter=ht,O.map.depthTexture.magFilter=ht):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bt,O.map.depthTexture.magFilter=Bt);O.camera.updateProjectionMatrix()}const Me=O.map.isWebGLCubeRenderTarget?6:1;for(let Ae=0;Ae<Me;Ae++){if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(O.map),e.clear());const he=O.getViewport(Ae);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),V.viewport(o)}if(B.isPointLight){const he=O.camera,Fe=O.matrix,et=B.distance||he.far;et!==he.far&&(he.far=et,he.updateProjectionMatrix()),vn.setFromMatrixPosition(B.matrixWorld),he.position.copy(vn),li.copy(he.position),li.add(pd[Ae]),he.up.copy(hd[Ae]),he.lookAt(li),he.updateMatrixWorld(),Fe.makeTranslation(-vn.x,-vn.y,-vn.z),qr.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),O._frustum.setFromProjectionMatrix(qr,he.coordinateSystem,he.reversedDepth)}else O.updateMatrices(B);i=O.getFrustum(),T(I,v,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Mn&&x(O,v),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(M,Y,w)};function x(L,I){const v=n.update(b);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,g.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Dt(a.x,a.y,{format:Ln,type:Yt})),u.uniforms.shadow_pass.value=L.map.depthTexture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,e.setRenderTarget(L.mapPass),e.clear(),e.renderBufferDirect(I,null,v,u,b,null),g.uniforms.shadow_pass.value=L.mapPass.texture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,e.setRenderTarget(L.map),e.clear(),e.renderBufferDirect(I,null,v,g,b,null)}function A(L,I,v,M){let Y=null;const w=v.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(w!==void 0)Y=w;else if(Y=v.isPointLight===!0?c:s,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const V=Y.uuid,z=I.uuid;let W=l[V];W===void 0&&(W={},l[V]=W);let K=W[z];K===void 0&&(K=Y.clone(),W[z]=K,I.addEventListener("dispose",U)),Y=K}if(Y.visible=I.visible,Y.wireframe=I.wireframe,M===Mn?Y.side=I.shadowSide!==null?I.shadowSide:I.side:Y.side=I.shadowSide!==null?I.shadowSide:m[I.side],Y.alphaMap=I.alphaMap,Y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,Y.map=I.map,Y.clipShadows=I.clipShadows,Y.clippingPlanes=I.clippingPlanes,Y.clipIntersection=I.clipIntersection,Y.displacementMap=I.displacementMap,Y.displacementScale=I.displacementScale,Y.displacementBias=I.displacementBias,Y.wireframeLinewidth=I.wireframeLinewidth,Y.linewidth=I.linewidth,v.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){const V=e.properties.get(Y);V.light=v}return Y}function T(L,I,v,M,Y){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&Y===Mn)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,L.matrixWorld);const z=n.update(L),W=L.material;if(Array.isArray(W)){const K=z.groups;for(let B=0,O=K.length;B<O;B++){const ie=K[B],re=W[ie.materialIndex];if(re&&re.visible){const Me=A(L,re,M,Y);L.onBeforeShadow(e,L,I,v,z,Me,ie),e.renderBufferDirect(v,null,z,Me,L,ie),L.onAfterShadow(e,L,I,v,z,Me,ie)}}}else if(W.visible){const K=A(L,W,M,Y);L.onBeforeShadow(e,L,I,v,z,K,null),e.renderBufferDirect(v,null,z,K,L,null),L.onAfterShadow(e,L,I,v,z,K,null)}}const V=L.children;for(let z=0,W=V.length;z<W;z++)T(V[z],I,v,M,Y)}function U(L){L.target.removeEventListener("dispose",U);for(const v in l){const M=l[v],Y=L.target.uuid;Y in M&&(M[Y].dispose(),delete M[Y])}}}function _d(e,n){function t(){let C=!1;const te=new gt;let Q=null;const fe=new gt(0,0,0,0);return{setMask:function(Z){Q!==Z&&!C&&(e.colorMask(Z,Z,Z,Z),Q=Z)},setLocked:function(Z){C=Z},setClear:function(Z,G,pe,Ce,Ze){Ze===!0&&(Z*=Ce,G*=Ce,pe*=Ce),te.set(Z,G,pe,Ce),fe.equals(te)===!1&&(e.clearColor(Z,G,pe,Ce),fe.copy(te))},reset:function(){C=!1,Q=null,fe.set(-1,0,0,0)}}}function i(){let C=!1,te=!1,Q=null,fe=null,Z=null;return{setReversed:function(G){if(te!==G){const pe=n.get("EXT_clip_control");G?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),te=G;const Ce=Z;Z=null,this.setClear(Ce)}},getReversed:function(){return te},setTest:function(G){G?J(e.DEPTH_TEST):ne(e.DEPTH_TEST)},setMask:function(G){Q!==G&&!C&&(e.depthMask(G),Q=G)},setFunc:function(G){if(te&&(G=cs[G]),fe!==G){switch(G){case Ko:e.depthFunc(e.NEVER);break;case Xo:e.depthFunc(e.ALWAYS);break;case zo:e.depthFunc(e.LESS);break;case Oi:e.depthFunc(e.LEQUAL);break;case Wo:e.depthFunc(e.EQUAL);break;case ko:e.depthFunc(e.GEQUAL);break;case Vo:e.depthFunc(e.GREATER);break;case Ho:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=G}},setLocked:function(G){C=G},setClear:function(G){Z!==G&&(Z=G,te&&(G=1-G),e.clearDepth(G))},reset:function(){C=!1,Q=null,fe=null,Z=null,te=!1}}}function a(){let C=!1,te=null,Q=null,fe=null,Z=null,G=null,pe=null,Ce=null,Ze=null;return{setTest:function(We){C||(We?J(e.STENCIL_TEST):ne(e.STENCIL_TEST))},setMask:function(We){te!==We&&!C&&(e.stencilMask(We),te=We)},setFunc:function(We,Nt,Ft){(Q!==We||fe!==Nt||Z!==Ft)&&(e.stencilFunc(We,Nt,Ft),Q=We,fe=Nt,Z=Ft)},setOp:function(We,Nt,Ft){(G!==We||pe!==Nt||Ce!==Ft)&&(e.stencilOp(We,Nt,Ft),G=We,pe=Nt,Ce=Ft)},setLocked:function(We){C=We},setClear:function(We){Ze!==We&&(e.clearStencil(We),Ze=We)},reset:function(){C=!1,te=null,Q=null,fe=null,Z=null,G=null,pe=null,Ce=null,Ze=null}}}const r=new t,o=new i,s=new a,c=new WeakMap,l=new WeakMap;let h={},m={},u=new WeakMap,g=[],E=null,b=!1,p=null,d=null,x=null,A=null,T=null,U=null,L=null,I=new He(0,0,0),v=0,M=!1,Y=null,w=null,V=null,z=null,W=null;const K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,O=0;const ie=e.getParameter(e.VERSION);ie.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(ie)[1]),B=O>=1):ie.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),B=O>=2);let re=null,Me={};const Ae=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),Fe=new gt().fromArray(Ae),et=new gt().fromArray(he);function tt(C,te,Q,fe){const Z=new Uint8Array(4),G=e.createTexture();e.bindTexture(C,G),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pe=0;pe<Q;pe++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(te+pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return G}const X={};X[e.TEXTURE_2D]=tt(e.TEXTURE_2D,e.TEXTURE_2D,1),X[e.TEXTURE_CUBE_MAP]=tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[e.TEXTURE_2D_ARRAY]=tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),X[e.TEXTURE_3D]=tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),J(e.DEPTH_TEST),o.setFunc(Oi),Ue(!1),it(_r),J(e.CULL_FACE),ke(Ht);function J(C){h[C]!==!0&&(e.enable(C),h[C]=!0)}function ne(C){h[C]!==!1&&(e.disable(C),h[C]=!1)}function we(C,te){return m[C]!==te?(e.bindFramebuffer(C,te),m[C]=te,C===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=te),C===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=te),!0):!1}function Te(C,te){let Q=g,fe=!1;if(C){Q=u.get(te),Q===void 0&&(Q=[],u.set(te,Q));const Z=C.textures;if(Q.length!==Z.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let G=0,pe=Z.length;G<pe;G++)Q[G]=e.COLOR_ATTACHMENT0+G;Q.length=Z.length,fe=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,fe=!0);fe&&e.drawBuffers(Q)}function be(C){return E!==C?(e.useProgram(C),E=C,!0):!1}const lt={[_n]:e.FUNC_ADD,[ao]:e.FUNC_SUBTRACT,[ro]:e.FUNC_REVERSE_SUBTRACT};lt[ls]=e.MIN,lt[fs]=e.MAX;const Oe={[xo]:e.ZERO,[Eo]:e.ONE,[So]:e.SRC_COLOR,[vo]:e.SRC_ALPHA,[go]:e.SRC_ALPHA_SATURATE,[_o]:e.DST_COLOR,[mo]:e.DST_ALPHA,[ho]:e.ONE_MINUS_SRC_COLOR,[po]:e.ONE_MINUS_SRC_ALPHA,[uo]:e.ONE_MINUS_DST_COLOR,[fo]:e.ONE_MINUS_DST_ALPHA,[lo]:e.CONSTANT_COLOR,[co]:e.ONE_MINUS_CONSTANT_COLOR,[so]:e.CONSTANT_ALPHA,[oo]:e.ONE_MINUS_CONSTANT_ALPHA};function ke(C,te,Q,fe,Z,G,pe,Ce,Ze,We){if(C===Ht){b===!0&&(ne(e.BLEND),b=!1);return}if(b===!1&&(J(e.BLEND),b=!0),C!==$o){if(C!==p||We!==M){if((d!==_n||T!==_n)&&(e.blendEquation(e.FUNC_ADD),d=_n,T=_n),We)switch(C){case Fn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sr:e.blendFunc(e.ONE,e.ONE);break;case vr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case gr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",C);break}else switch(C){case Fn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case vr:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gr:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",C);break}x=null,A=null,U=null,L=null,I.set(0,0,0),v=0,p=C,M=We}return}Z=Z||te,G=G||Q,pe=pe||fe,(te!==d||Z!==T)&&(e.blendEquationSeparate(lt[te],lt[Z]),d=te,T=Z),(Q!==x||fe!==A||G!==U||pe!==L)&&(e.blendFuncSeparate(Oe[Q],Oe[fe],Oe[G],Oe[pe]),x=Q,A=fe,U=G,L=pe),(Ce.equals(I)===!1||Ze!==v)&&(e.blendColor(Ce.r,Ce.g,Ce.b,Ze),I.copy(Ce),v=Ze),p=C,M=!1}function Ke(C,te){C.side===Pt?ne(e.CULL_FACE):J(e.CULL_FACE);let Q=C.side===vt;te&&(Q=!Q),Ue(Q),C.blending===Fn&&C.transparent===!1?ke(Ht):ke(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);const fe=C.stencilWrite;s.setTest(fe),fe&&(s.setMask(C.stencilWriteMask),s.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),s.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ot(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?J(e.SAMPLE_ALPHA_TO_COVERAGE):ne(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(C){Y!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),Y=C)}function it(C){C!==qo?(J(e.CULL_FACE),C!==w&&(C===_r?e.cullFace(e.BACK):C===Yo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ne(e.CULL_FACE),w=C}function R(C){C!==V&&(B&&e.lineWidth(C),V=C)}function ot(C,te,Q){C?(J(e.POLYGON_OFFSET_FILL),(z!==te||W!==Q)&&(z=te,W=Q,o.getReversed()&&(te=-te),e.polygonOffset(te,Q))):ne(e.POLYGON_OFFSET_FILL)}function Ve(C){C?J(e.SCISSOR_TEST):ne(e.SCISSOR_TEST)}function $e(C){C===void 0&&(C=e.TEXTURE0+K-1),re!==C&&(e.activeTexture(C),re=C)}function ge(C,te,Q){Q===void 0&&(re===null?Q=e.TEXTURE0+K-1:Q=re);let fe=Me[Q];fe===void 0&&(fe={type:void 0,texture:void 0},Me[Q]=fe),(fe.type!==C||fe.texture!==te)&&(re!==Q&&(e.activeTexture(Q),re=Q),e.bindTexture(C,te||X[C]),fe.type=C,fe.texture=te)}function S(){const C=Me[re];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function f(){try{e.compressedTexImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function k(){try{e.texSubImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function q(){try{e.texSubImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ue(){try{e.compressedTexSubImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function ee(){try{e.texStorage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function xe(){try{e.texStorage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function Re(){try{e.texImage2D(...arguments)}catch(C){Qe("WebGLState:",C)}}function $(){try{e.texImage3D(...arguments)}catch(C){Qe("WebGLState:",C)}}function j(C){Fe.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),Fe.copy(C))}function de(C){et.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),et.copy(C))}function me(C,te){let Q=l.get(te);Q===void 0&&(Q=new WeakMap,l.set(te,Q));let fe=Q.get(C);fe===void 0&&(fe=e.getUniformBlockIndex(te,C.name),Q.set(C,fe))}function ce(C,te){const fe=l.get(te).get(C);c.get(te)!==fe&&(e.uniformBlockBinding(te,fe,C.__bindingPointIndex),c.set(te,fe))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},re=null,Me={},m={},u=new WeakMap,g=[],E=null,b=!1,p=null,d=null,x=null,A=null,T=null,U=null,L=null,I=new He(0,0,0),v=0,M=!1,Y=null,w=null,V=null,z=null,W=null,Fe.set(0,0,e.canvas.width,e.canvas.height),et.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:J,disable:ne,bindFramebuffer:we,drawBuffers:Te,useProgram:be,setBlending:ke,setMaterial:Ke,setFlipSided:Ue,setCullFace:it,setLineWidth:R,setPolygonOffset:ot,setScissorTest:Ve,activeTexture:$e,bindTexture:ge,unbindTexture:S,compressedTexImage2D:f,compressedTexImage3D:P,texImage2D:Re,texImage3D:$,updateUBOMapping:me,uniformBlockBinding:ce,texStorage2D:ee,texStorage3D:xe,texSubImage2D:k,texSubImage3D:q,compressedTexSubImage2D:H,compressedTexSubImage3D:ue,scissor:j,viewport:de,reset:Ie}}function gd(e,n,t,i,a,r,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let m;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(S,f){return g?new OffscreenCanvas(S,f):rs("canvas")}function b(S,f,P){let k=1;const q=ge(S);if((q.width>P||q.height>P)&&(k=P/Math.max(q.width,q.height)),k<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const H=Math.floor(k*q.width),ue=Math.floor(k*q.height);m===void 0&&(m=E(H,ue));const ee=f?E(H,ue):m;return ee.width=H,ee.height=ue,ee.getContext("2d").drawImage(S,0,0,H,ue),Ye("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+H+"x"+ue+")."),ee}else return"data"in S&&Ye("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),S;return S}function p(S){return S.generateMipmaps}function d(S){e.generateMipmap(S)}function x(S){return S.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?e.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(S,f,P,k,q=!1){if(S!==null){if(e[S]!==void 0)return e[S];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let H=f;if(f===e.RED&&(P===e.FLOAT&&(H=e.R32F),P===e.HALF_FLOAT&&(H=e.R16F),P===e.UNSIGNED_BYTE&&(H=e.R8)),f===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.R8UI),P===e.UNSIGNED_SHORT&&(H=e.R16UI),P===e.UNSIGNED_INT&&(H=e.R32UI),P===e.BYTE&&(H=e.R8I),P===e.SHORT&&(H=e.R16I),P===e.INT&&(H=e.R32I)),f===e.RG&&(P===e.FLOAT&&(H=e.RG32F),P===e.HALF_FLOAT&&(H=e.RG16F),P===e.UNSIGNED_BYTE&&(H=e.RG8)),f===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RG8UI),P===e.UNSIGNED_SHORT&&(H=e.RG16UI),P===e.UNSIGNED_INT&&(H=e.RG32UI),P===e.BYTE&&(H=e.RG8I),P===e.SHORT&&(H=e.RG16I),P===e.INT&&(H=e.RG32I)),f===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGB8UI),P===e.UNSIGNED_SHORT&&(H=e.RGB16UI),P===e.UNSIGNED_INT&&(H=e.RGB32UI),P===e.BYTE&&(H=e.RGB8I),P===e.SHORT&&(H=e.RGB16I),P===e.INT&&(H=e.RGB32I)),f===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),P===e.UNSIGNED_INT&&(H=e.RGBA32UI),P===e.BYTE&&(H=e.RGBA8I),P===e.SHORT&&(H=e.RGBA16I),P===e.INT&&(H=e.RGBA32I)),f===e.RGB&&(P===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),f===e.RGBA){const ue=q?Aa:Je.getTransfer(k);P===e.FLOAT&&(H=e.RGBA32F),P===e.HALF_FLOAT&&(H=e.RGBA16F),P===e.UNSIGNED_BYTE&&(H=ue===je?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function T(S,f){let P;return S?f===null||f===tn||f===Cn?P=e.DEPTH24_STENCIL8:f===Kt?P=e.DEPTH32F_STENCIL8:f===Vn&&(P=e.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===tn||f===Cn?P=e.DEPTH_COMPONENT24:f===Kt?P=e.DEPTH_COMPONENT32F:f===Vn&&(P=e.DEPTH_COMPONENT16),P}function U(S,f){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Bt&&S.minFilter!==ht?Math.log2(Math.max(f.width,f.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?f.mipmaps.length:1}function L(S){const f=S.target;f.removeEventListener("dispose",L),v(f),f.isVideoTexture&&h.delete(f)}function I(S){const f=S.target;f.removeEventListener("dispose",I),Y(f)}function v(S){const f=i.get(S);if(f.__webglInit===void 0)return;const P=S.source,k=u.get(P);if(k){const q=k[f.__cacheKey];q.usedTimes--,q.usedTimes===0&&M(S),Object.keys(k).length===0&&u.delete(P)}i.remove(S)}function M(S){const f=i.get(S);e.deleteTexture(f.__webglTexture);const P=S.source,k=u.get(P);delete k[f.__cacheKey],o.memory.textures--}function Y(S){const f=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(f.__webglFramebuffer[k]))for(let q=0;q<f.__webglFramebuffer[k].length;q++)e.deleteFramebuffer(f.__webglFramebuffer[k][q]);else e.deleteFramebuffer(f.__webglFramebuffer[k]);f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer[k])}else{if(Array.isArray(f.__webglFramebuffer))for(let k=0;k<f.__webglFramebuffer.length;k++)e.deleteFramebuffer(f.__webglFramebuffer[k]);else e.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&e.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let k=0;k<f.__webglColorRenderbuffer.length;k++)f.__webglColorRenderbuffer[k]&&e.deleteRenderbuffer(f.__webglColorRenderbuffer[k]);f.__webglDepthRenderbuffer&&e.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const P=S.textures;for(let k=0,q=P.length;k<q;k++){const H=i.get(P[k]);H.__webglTexture&&(e.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(P[k])}i.remove(S)}let w=0;function V(){w=0}function z(){const S=w;return S>=a.maxTextures&&Ye("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+a.maxTextures),w+=1,S}function W(S){const f=[];return f.push(S.wrapS),f.push(S.wrapT),f.push(S.wrapR||0),f.push(S.magFilter),f.push(S.minFilter),f.push(S.anisotropy),f.push(S.internalFormat),f.push(S.format),f.push(S.type),f.push(S.generateMipmaps),f.push(S.premultiplyAlpha),f.push(S.flipY),f.push(S.unpackAlignment),f.push(S.colorSpace),f.join()}function K(S,f){const P=i.get(S);if(S.isVideoTexture&&Ve(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&P.__version!==S.version){const k=S.image;if(k===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{X(P,S,f);return}}else S.isExternalTexture&&(P.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+f)}function B(S,f){const P=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&P.__version!==S.version){X(P,S,f);return}else S.isExternalTexture&&(P.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+f)}function O(S,f){const P=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&P.__version!==S.version){X(P,S,f);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+f)}function ie(S,f){const P=i.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&P.__version!==S.version){J(P,S,f);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+f)}const re={[Hn]:e.REPEAT,[Gn]:e.CLAMP_TO_EDGE,[ia]:e.MIRRORED_REPEAT},Me={[Bt]:e.NEAREST,[ra]:e.NEAREST_MIPMAP_NEAREST,[xn]:e.NEAREST_MIPMAP_LINEAR,[ht]:e.LINEAR,[yn]:e.LINEAR_MIPMAP_NEAREST,[Xt]:e.LINEAR_MIPMAP_LINEAR},Ae={[Co]:e.NEVER,[bo]:e.ALWAYS,[Ro]:e.LESS,[Ti]:e.LEQUAL,[Ao]:e.EQUAL,[Mi]:e.GEQUAL,[To]:e.GREATER,[Mo]:e.NOTEQUAL};function he(S,f){if(f.type===Kt&&n.has("OES_texture_float_linear")===!1&&(f.magFilter===ht||f.magFilter===yn||f.magFilter===xn||f.magFilter===Xt||f.minFilter===ht||f.minFilter===yn||f.minFilter===xn||f.minFilter===Xt)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(S,e.TEXTURE_WRAP_S,re[f.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,re[f.wrapT]),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,re[f.wrapR]),e.texParameteri(S,e.TEXTURE_MAG_FILTER,Me[f.magFilter]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,Me[f.minFilter]),f.compareFunction&&(e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,Ae[f.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===Bt||f.minFilter!==xn&&f.minFilter!==Xt||f.type===Kt&&n.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const P=n.get("EXT_texture_filter_anisotropic");e.texParameterf(S,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,a.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function Fe(S,f){let P=!1;S.__webglInit===void 0&&(S.__webglInit=!0,f.addEventListener("dispose",L));const k=f.source;let q=u.get(k);q===void 0&&(q={},u.set(k,q));const H=W(f);if(H!==S.__cacheKey){q[H]===void 0&&(q[H]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,P=!0),q[H].usedTimes++;const ue=q[S.__cacheKey];ue!==void 0&&(q[S.__cacheKey].usedTimes--,ue.usedTimes===0&&M(f)),S.__cacheKey=H,S.__webglTexture=q[H].texture}return P}function et(S,f,P){return Math.floor(Math.floor(S/P)/f)}function tt(S,f,P,k){const H=S.updateRanges;if(H.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,f.width,f.height,P,k,f.data);else{H.sort(($,j)=>$.start-j.start);let ue=0;for(let $=1;$<H.length;$++){const j=H[ue],de=H[$],me=j.start+j.count,ce=et(de.start,f.width,4),Ie=et(j.start,f.width,4);de.start<=me+1&&ce===Ie&&et(de.start+de.count-1,f.width,4)===ce?j.count=Math.max(j.count,de.start+de.count-j.start):(++ue,H[ue]=de)}H.length=ue+1;const ee=e.getParameter(e.UNPACK_ROW_LENGTH),xe=e.getParameter(e.UNPACK_SKIP_PIXELS),Re=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,f.width);for(let $=0,j=H.length;$<j;$++){const de=H[$],me=Math.floor(de.start/4),ce=Math.ceil(de.count/4),Ie=me%f.width,C=Math.floor(me/f.width),te=ce,Q=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),e.pixelStorei(e.UNPACK_SKIP_ROWS,C),t.texSubImage2D(e.TEXTURE_2D,0,Ie,C,te,Q,P,k,f.data)}S.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,Re)}}function X(S,f,P){let k=e.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(k=e.TEXTURE_2D_ARRAY),f.isData3DTexture&&(k=e.TEXTURE_3D);const q=Fe(S,f),H=f.source;t.bindTexture(k,S.__webglTexture,e.TEXTURE0+P);const ue=i.get(H);if(H.version!==ue.__version||q===!0){t.activeTexture(e.TEXTURE0+P);const ee=Je.getPrimaries(Je.workingColorSpace),xe=f.colorSpace===cn?null:Je.getPrimaries(f.colorSpace),Re=f.colorSpace===cn||ee===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let $=b(f.image,!1,a.maxTextureSize);$=$e(f,$);const j=r.convert(f.format,f.colorSpace),de=r.convert(f.type);let me=A(f.internalFormat,j,de,f.colorSpace,f.isVideoTexture);he(k,f);let ce;const Ie=f.mipmaps,C=f.isVideoTexture!==!0,te=ue.__version===void 0||q===!0,Q=H.dataReady,fe=U(f,$);if(f.isDepthTexture)me=T(f.format===fn,f.type),te&&(C?t.texStorage2D(e.TEXTURE_2D,1,me,$.width,$.height):t.texImage2D(e.TEXTURE_2D,0,me,$.width,$.height,0,j,de,null));else if(f.isDataTexture)if(Ie.length>0){C&&te&&t.texStorage2D(e.TEXTURE_2D,fe,me,Ie[0].width,Ie[0].height);for(let Z=0,G=Ie.length;Z<G;Z++)ce=Ie[Z],C?Q&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ce.width,ce.height,j,de,ce.data):t.texImage2D(e.TEXTURE_2D,Z,me,ce.width,ce.height,0,j,de,ce.data);f.generateMipmaps=!1}else C?(te&&t.texStorage2D(e.TEXTURE_2D,fe,me,$.width,$.height),Q&&tt(f,$,j,de)):t.texImage2D(e.TEXTURE_2D,0,me,$.width,$.height,0,j,de,$.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){C&&te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,me,Ie[0].width,Ie[0].height,$.depth);for(let Z=0,G=Ie.length;Z<G;Z++)if(ce=Ie[Z],f.format!==Ot)if(j!==null)if(C){if(Q)if(f.layerUpdates.size>0){const pe=Er(ce.width,ce.height,f.format,f.type);for(const Ce of f.layerUpdates){const Ze=ce.data.subarray(Ce*pe/ce.data.BYTES_PER_ELEMENT,(Ce+1)*pe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Ce,ce.width,ce.height,1,j,Ze)}f.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ce.width,ce.height,$.depth,j,ce.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,me,ce.width,ce.height,$.depth,0,ce.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?Q&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ce.width,ce.height,$.depth,j,de,ce.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,me,ce.width,ce.height,$.depth,0,j,de,ce.data)}else{C&&te&&t.texStorage2D(e.TEXTURE_2D,fe,me,Ie[0].width,Ie[0].height);for(let Z=0,G=Ie.length;Z<G;Z++)ce=Ie[Z],f.format!==Ot?j!==null?C?Q&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,ce.width,ce.height,j,ce.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,me,ce.width,ce.height,0,ce.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?Q&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ce.width,ce.height,j,de,ce.data):t.texImage2D(e.TEXTURE_2D,Z,me,ce.width,ce.height,0,j,de,ce.data)}else if(f.isDataArrayTexture)if(C){if(te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,me,$.width,$.height,$.depth),Q)if(f.layerUpdates.size>0){const Z=Er($.width,$.height,f.format,f.type);for(const G of f.layerUpdates){const pe=$.data.subarray(G*Z/$.data.BYTES_PER_ELEMENT,(G+1)*Z/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,G,$.width,$.height,1,j,de,pe)}f.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,j,de,$.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,me,$.width,$.height,$.depth,0,j,de,$.data);else if(f.isData3DTexture)C?(te&&t.texStorage3D(e.TEXTURE_3D,fe,me,$.width,$.height,$.depth),Q&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,j,de,$.data)):t.texImage3D(e.TEXTURE_3D,0,me,$.width,$.height,$.depth,0,j,de,$.data);else if(f.isFramebufferTexture){if(te)if(C)t.texStorage2D(e.TEXTURE_2D,fe,me,$.width,$.height);else{let Z=$.width,G=$.height;for(let pe=0;pe<fe;pe++)t.texImage2D(e.TEXTURE_2D,pe,me,Z,G,0,j,de,null),Z>>=1,G>>=1}}else if(Ie.length>0){if(C&&te){const Z=ge(Ie[0]);t.texStorage2D(e.TEXTURE_2D,fe,me,Z.width,Z.height)}for(let Z=0,G=Ie.length;Z<G;Z++)ce=Ie[Z],C?Q&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,j,de,ce):t.texImage2D(e.TEXTURE_2D,Z,me,j,de,ce);f.generateMipmaps=!1}else if(C){if(te){const Z=ge($);t.texStorage2D(e.TEXTURE_2D,fe,me,Z.width,Z.height)}Q&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,j,de,$)}else t.texImage2D(e.TEXTURE_2D,0,me,j,de,$);p(f)&&d(k),ue.__version=H.version,f.onUpdate&&f.onUpdate(f)}S.__version=f.version}function J(S,f,P){if(f.image.length!==6)return;const k=Fe(S,f),q=f.source;t.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+P);const H=i.get(q);if(q.version!==H.__version||k===!0){t.activeTexture(e.TEXTURE0+P);const ue=Je.getPrimaries(Je.workingColorSpace),ee=f.colorSpace===cn?null:Je.getPrimaries(f.colorSpace),xe=f.colorSpace===cn||ue===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Re=f.isCompressedTexture||f.image[0].isCompressedTexture,$=f.image[0]&&f.image[0].isDataTexture,j=[];for(let G=0;G<6;G++)!Re&&!$?j[G]=b(f.image[G],!0,a.maxCubemapSize):j[G]=$?f.image[G].image:f.image[G],j[G]=$e(f,j[G]);const de=j[0],me=r.convert(f.format,f.colorSpace),ce=r.convert(f.type),Ie=A(f.internalFormat,me,ce,f.colorSpace),C=f.isVideoTexture!==!0,te=H.__version===void 0||k===!0,Q=q.dataReady;let fe=U(f,de);he(e.TEXTURE_CUBE_MAP,f);let Z;if(Re){C&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ie,de.width,de.height);for(let G=0;G<6;G++){Z=j[G].mipmaps;for(let pe=0;pe<Z.length;pe++){const Ce=Z[pe];f.format!==Ot?me!==null?C?Q&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,0,0,Ce.width,Ce.height,me,Ce.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,Ie,Ce.width,Ce.height,0,Ce.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,0,0,Ce.width,Ce.height,me,ce,Ce.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,Ie,Ce.width,Ce.height,0,me,ce,Ce.data)}}}else{if(Z=f.mipmaps,C&&te){Z.length>0&&fe++;const G=ge(j[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ie,G.width,G.height)}for(let G=0;G<6;G++)if($){C?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,j[G].width,j[G].height,me,ce,j[G].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,Ie,j[G].width,j[G].height,0,me,ce,j[G].data);for(let pe=0;pe<Z.length;pe++){const Ze=Z[pe].image[G].image;C?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,0,0,Ze.width,Ze.height,me,ce,Ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,Ie,Ze.width,Ze.height,0,me,ce,Ze.data)}}else{C?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,me,ce,j[G]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,Ie,me,ce,j[G]);for(let pe=0;pe<Z.length;pe++){const Ce=Z[pe];C?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,0,0,me,ce,Ce.image[G]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,Ie,me,ce,Ce.image[G])}}}p(f)&&d(e.TEXTURE_CUBE_MAP),H.__version=q.version,f.onUpdate&&f.onUpdate(f)}S.__version=f.version}function ne(S,f,P,k,q,H){const ue=r.convert(P.format,P.colorSpace),ee=r.convert(P.type),xe=A(P.internalFormat,ue,ee,P.colorSpace),Re=i.get(f),$=i.get(P);if($.__renderTarget=f,!Re.__hasExternalTextures){const j=Math.max(1,f.width>>H),de=Math.max(1,f.height>>H);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?t.texImage3D(q,H,xe,j,de,f.depth,0,ue,ee,null):t.texImage2D(q,H,xe,j,de,0,ue,ee,null)}t.bindFramebuffer(e.FRAMEBUFFER,S),ot(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,k,q,$.__webglTexture,0,R(f)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,k,q,$.__webglTexture,H),t.bindFramebuffer(e.FRAMEBUFFER,null)}function we(S,f,P){if(e.bindRenderbuffer(e.RENDERBUFFER,S),f.depthBuffer){const k=f.depthTexture,q=k&&k.isDepthTexture?k.type:null,H=T(f.stencilBuffer,q),ue=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(f),H,f.width,f.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(f),H,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,H,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,S)}else{const k=f.textures;for(let q=0;q<k.length;q++){const H=k[q],ue=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),xe=A(H.internalFormat,ue,ee,H.colorSpace);ot(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(f),xe,f.width,f.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(f),xe,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,xe,f.width,f.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(S,f,P){const k=f.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,S),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(f.depthTexture);if(q.__renderTarget=f,(!q.__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),k){if(q.__webglInit===void 0&&(q.__webglInit=!0,f.depthTexture.addEventListener("dispose",L)),q.__webglTexture===void 0){q.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),he(e.TEXTURE_CUBE_MAP,f.depthTexture);const Re=r.convert(f.depthTexture.format),$=r.convert(f.depthTexture.type);let j;f.depthTexture.format===hn?j=e.DEPTH_COMPONENT24:f.depthTexture.format===fn&&(j=e.DEPTH24_STENCIL8);for(let de=0;de<6;de++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,j,f.width,f.height,0,Re,$,null)}}else K(f.depthTexture,0);const H=q.__webglTexture,ue=R(f),ee=k?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,xe=f.depthTexture.format===fn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(f.depthTexture.format===hn)ot(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,H,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,H,0);else if(f.depthTexture.format===fn)ot(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,H,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,H,0);else throw new Error("Unknown depthTexture format")}function be(S){const f=i.get(S),P=S.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==S.depthTexture){const k=S.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),k){const q=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,k.removeEventListener("dispose",q)};k.addEventListener("dispose",q),f.__depthDisposeCallback=q}f.__boundDepthTexture=k}if(S.depthTexture&&!f.__autoAllocateDepthBuffer)if(P)for(let k=0;k<6;k++)Te(f.__webglFramebuffer[k],S,k);else{const k=S.texture.mipmaps;k&&k.length>0?Te(f.__webglFramebuffer[0],S,0):Te(f.__webglFramebuffer,S,0)}else if(P){f.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[k]),f.__webglDepthbuffer[k]===void 0)f.__webglDepthbuffer[k]=e.createRenderbuffer(),we(f.__webglDepthbuffer[k],S,!1);else{const q=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=f.__webglDepthbuffer[k];e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,H)}}else{const k=S.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=e.createRenderbuffer(),we(f.__webglDepthbuffer,S,!1);else{const q=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=f.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,H)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function lt(S,f,P){const k=i.get(S);f!==void 0&&ne(k.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&be(S)}function Oe(S){const f=S.texture,P=i.get(S),k=i.get(f);S.addEventListener("dispose",I);const q=S.textures,H=S.isWebGLCubeRenderTarget===!0,ue=q.length>1;if(ue||(k.__webglTexture===void 0&&(k.__webglTexture=e.createTexture()),k.__version=f.version,o.memory.textures++),H){P.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(f.mipmaps&&f.mipmaps.length>0){P.__webglFramebuffer[ee]=[];for(let xe=0;xe<f.mipmaps.length;xe++)P.__webglFramebuffer[ee][xe]=e.createFramebuffer()}else P.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(f.mipmaps&&f.mipmaps.length>0){P.__webglFramebuffer=[];for(let ee=0;ee<f.mipmaps.length;ee++)P.__webglFramebuffer[ee]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(ue)for(let ee=0,xe=q.length;ee<xe;ee++){const Re=i.get(q[ee]);Re.__webglTexture===void 0&&(Re.__webglTexture=e.createTexture(),o.memory.textures++)}if(S.samples>0&&ot(S)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ee=0;ee<q.length;ee++){const xe=q[ee];P.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[ee]);const Re=r.convert(xe.format,xe.colorSpace),$=r.convert(xe.type),j=A(xe.internalFormat,Re,$,xe.colorSpace,S.isXRRenderTarget===!0),de=R(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,de,j,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,P.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),we(P.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(H){t.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture),he(e.TEXTURE_CUBE_MAP,f);for(let ee=0;ee<6;ee++)if(f.mipmaps&&f.mipmaps.length>0)for(let xe=0;xe<f.mipmaps.length;xe++)ne(P.__webglFramebuffer[ee][xe],S,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe);else ne(P.__webglFramebuffer[ee],S,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(f)&&d(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ee=0,xe=q.length;ee<xe;ee++){const Re=q[ee],$=i.get(Re);let j=e.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(j=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(j,$.__webglTexture),he(j,Re),ne(P.__webglFramebuffer,S,Re,e.COLOR_ATTACHMENT0+ee,j,0),p(Re)&&d(j)}t.unbindTexture()}else{let ee=e.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ee=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),he(ee,f),f.mipmaps&&f.mipmaps.length>0)for(let xe=0;xe<f.mipmaps.length;xe++)ne(P.__webglFramebuffer[xe],S,f,e.COLOR_ATTACHMENT0,ee,xe);else ne(P.__webglFramebuffer,S,f,e.COLOR_ATTACHMENT0,ee,0);p(f)&&d(ee),t.unbindTexture()}S.depthBuffer&&be(S)}function ke(S){const f=S.textures;for(let P=0,k=f.length;P<k;P++){const q=f[P];if(p(q)){const H=x(S),ue=i.get(q).__webglTexture;t.bindTexture(H,ue),d(H),t.unbindTexture()}}}const Ke=[],Ue=[];function it(S){if(S.samples>0){if(ot(S)===!1){const f=S.textures,P=S.width,k=S.height;let q=e.COLOR_BUFFER_BIT;const H=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(S),ee=f.length>1;if(ee)for(let Re=0;Re<f.length;Re++)t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);const xe=S.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Re=0;Re<f.length;Re++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]);const $=i.get(f[Re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,$,0)}e.blitFramebuffer(0,0,P,k,0,0,P,k,q,e.NEAREST),c===!0&&(Ke.length=0,Ue.length=0,Ke.push(e.COLOR_ATTACHMENT0+Re),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ke.push(H),Ue.push(H),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ue)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let Re=0;Re<f.length;Re++){t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,ue.__webglColorRenderbuffer[Re]);const $=i.get(f[Re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,$,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const f=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[f])}}}function R(S){return Math.min(a.maxSamples,S.samples)}function ot(S){const f=i.get(S);return S.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function Ve(S){const f=o.render.frame;h.get(S)!==f&&(h.set(S,f),S.update())}function $e(S,f){const P=S.colorSpace,k=S.format,q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||P!==St&&P!==cn&&(Je.getTransfer(P)===je?(k!==Ot||q!==Lt)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",P)),f}function ge(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=B,this.setTexture3D=O,this.setTextureCube=ie,this.rebindTextures=lt,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function vd(e,n){function t(i,a=cn){let r;const o=Je.getTransfer(a);if(i===Lt)return e.UNSIGNED_BYTE;if(i===ca)return e.UNSIGNED_SHORT_4_4_4_4;if(i===la)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Io)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===yo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===No)return e.BYTE;if(i===Fo)return e.SHORT;if(i===Vn)return e.UNSIGNED_SHORT;if(i===da)return e.INT;if(i===tn)return e.UNSIGNED_INT;if(i===Kt)return e.FLOAT;if(i===Yt)return e.HALF_FLOAT;if(i===Oo)return e.ALPHA;if(i===Bo)return e.RGB;if(i===Ot)return e.RGBA;if(i===hn)return e.DEPTH_COMPONENT;if(i===fn)return e.DEPTH_STENCIL;if(i===Go)return e.RED;if(i===sa)return e.RED_INTEGER;if(i===Ln)return e.RG;if(i===oa)return e.RG_INTEGER;if(i===aa)return e.RGBA_INTEGER;if(i===Zn||i===jn||i===Qn||i===Jn)if(o===je)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bi||i===Gi||i===Hi||i===Vi)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bi)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hi)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vi)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ki||i===Wi||i===zi||i===Xi||i===Ki||i===qi||i===Yi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ki||i===Wi)return o===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zi)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xi)return r.COMPRESSED_R11_EAC;if(i===Ki)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qi)return r.COMPRESSED_RG11_EAC;if(i===Yi)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$i||i===Zi||i===ji||i===Qi||i===Ji||i===er||i===tr||i===nr||i===ir||i===rr||i===ar||i===or||i===sr||i===cr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$i)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zi)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ji)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qi)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ji)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===er)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tr)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nr)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ir)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rr)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ar)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===or)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sr)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cr)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lr||i===fr||i===ur)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===lr)return o===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ur)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dr||i===pr||i===hr||i===mr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Sd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ed=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new fa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Vt({vertexShader:Sd,fragmentShader:Ed,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Md extends eo{constructor(n,t){super();const i=this;let a=null,r=1,o=null,s="local-floor",c=1,l=null,h=null,m=null,u=null,g=null,E=null;const b=typeof XRWebGLBinding<"u",p=new xd,d={},x=t.getContextAttributes();let A=null,T=null;const U=[],L=[],I=new mt;let v=null;const M=new An;M.viewport=new gt;const Y=new An;Y.viewport=new gt;const w=[M,Y],V=new to;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=U[X];return J===void 0&&(J=new $n,U[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=U[X];return J===void 0&&(J=new $n,U[X]=J),J.getGripSpace()},this.getHand=function(X){let J=U[X];return J===void 0&&(J=new $n,U[X]=J),J.getHandSpace()};function K(X){const J=L.indexOf(X.inputSource);if(J===-1)return;const ne=U[J];ne!==void 0&&(ne.update(X.inputSource,X.frame,l||o),ne.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){a.removeEventListener("select",K),a.removeEventListener("selectstart",K),a.removeEventListener("selectend",K),a.removeEventListener("squeeze",K),a.removeEventListener("squeezestart",K),a.removeEventListener("squeezeend",K),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",O);for(let X=0;X<U.length;X++){const J=L[X];J!==null&&(L[X]=null,U[X].disconnect(J))}z=null,W=null,p.reset();for(const X in d)delete d[X];n.setRenderTarget(A),g=null,u=null,m=null,a=null,T=null,tt.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(A=n.getRenderTarget(),a.addEventListener("select",K),a.addEventListener("selectstart",K),a.addEventListener("selectend",K),a.addEventListener("squeeze",K),a.addEventListener("squeezestart",K),a.addEventListener("squeezeend",K),a.addEventListener("end",B),a.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(I),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,we=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=x.stencil?fn:hn,we=x.stencil?Cn:tn);const be={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(be),a.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),T=new Dt(u.textureWidth,u.textureHeight,{format:Ot,type:Lt,depthTexture:new Bn(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ne={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(a,t,ne),a.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Dt(g.framebufferWidth,g.framebufferHeight,{format:Ot,type:Lt,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await a.requestReferenceSpace(s),tt.setContext(a),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(X){for(let J=0;J<X.removed.length;J++){const ne=X.removed[J],we=L.indexOf(ne);we>=0&&(L[we]=null,U[we].disconnect(ne))}for(let J=0;J<X.added.length;J++){const ne=X.added[J];let we=L.indexOf(ne);if(we===-1){for(let be=0;be<U.length;be++)if(be>=L.length){L.push(ne),we=be;break}else if(L[be]===null){L[be]=ne,we=be;break}if(we===-1)break}const Te=U[we];Te&&Te.connect(ne)}}const ie=new Le,re=new Le;function Me(X,J,ne){ie.setFromMatrixPosition(J.matrixWorld),re.setFromMatrixPosition(ne.matrixWorld);const we=ie.distanceTo(re),Te=J.projectionMatrix.elements,be=ne.projectionMatrix.elements,lt=Te[14]/(Te[10]-1),Oe=Te[14]/(Te[10]+1),ke=(Te[9]+1)/Te[5],Ke=(Te[9]-1)/Te[5],Ue=(Te[8]-1)/Te[0],it=(be[8]+1)/be[0],R=lt*Ue,ot=lt*it,Ve=we/(-Ue+it),$e=Ve*-Ue;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX($e),X.translateZ(Ve),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Te[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const ge=lt+Ve,S=Oe+Ve,f=R-$e,P=ot+(we-$e),k=ke*Oe/S*ge,q=Ke*Oe/S*ge;X.projectionMatrix.makePerspective(f,P,k,q,ge,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ae(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let J=X.near,ne=X.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),V.near=Y.near=M.near=J,V.far=Y.far=M.far=ne,(z!==V.near||W!==V.far)&&(a.updateRenderState({depthNear:V.near,depthFar:V.far}),z=V.near,W=V.far),V.layers.mask=X.layers.mask|6,M.layers.mask=V.layers.mask&-5,Y.layers.mask=V.layers.mask&-3;const we=X.parent,Te=V.cameras;Ae(V,we);for(let be=0;be<Te.length;be++)Ae(Te[be],we);Te.length===2?Me(V,M,Y):V.projectionMatrix.copy(M.projectionMatrix),he(X,V,we)};function he(X,J,ne){ne===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(ne.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=no*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(X){return d[X]};let Fe=null;function et(X,J){if(h=J.getViewerPose(l||o),E=J,h!==null){const ne=h.views;g!==null&&(n.setRenderTargetFramebuffer(T,g.framebuffer),n.setRenderTarget(T));let we=!1;ne.length!==V.cameras.length&&(V.cameras.length=0,we=!0);for(let Oe=0;Oe<ne.length;Oe++){const ke=ne[Oe];let Ke=null;if(g!==null)Ke=g.getViewport(ke);else{const it=m.getViewSubImage(u,ke);Ke=it.viewport,Oe===0&&(n.setRenderTargetTextures(T,it.colorTexture,it.depthStencilTexture),n.setRenderTarget(T))}let Ue=w[Oe];Ue===void 0&&(Ue=new An,Ue.layers.enable(Oe),Ue.viewport=new gt,w[Oe]=Ue),Ue.matrix.fromArray(ke.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ke.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Oe===0&&(V.matrix.copy(Ue.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),we===!0&&V.cameras.push(Ue)}const Te=a.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){m=i.getBinding();const Oe=m.getDepthInformation(ne[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,a.renderState)}if(Te&&Te.includes("camera-access")&&b){n.state.unbindTexture(),m=i.getBinding();for(let Oe=0;Oe<ne.length;Oe++){const ke=ne[Oe].camera;if(ke){let Ke=d[ke];Ke||(Ke=new fa,d[ke]=Ke);const Ue=m.getCameraImage(ke);Ke.sourceTexture=Ue}}}}for(let ne=0;ne<U.length;ne++){const we=L[ne],Te=U[ne];we!==null&&Te!==void 0&&Te.update(we,J,l||o)}Fe&&Fe(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),E=null}const tt=new Ia;tt.setAnimationLoop(et),this.setAnimationLoop=function(X){Fe=X},this.dispose=function(){}}}const Qt=new ma,Td=new It;function Ad(e,n){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,ha(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function a(p,d,x,A,T){d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),m(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&g(p,d,T)):d.isMeshMatcapMaterial?(r(p,d),E(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),b(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&s(p,d)):d.isPointsMaterial?c(p,d,x,A):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===vt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===vt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=n.get(d),A=x.envMap,T=x.envMapRotation;A&&(p.envMap.value=A,Qt.copy(T),Qt.x*=-1,Qt.y*=-1,Qt.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Qt.y*=-1,Qt.z*=-1),p.envMapRotation.value.setFromMatrix4(Td.makeRotationFromEuler(Qt)),p.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function s(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,x,A){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=A*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function m(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function g(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===vt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function E(p,d){d.matcap&&(p.matcap.value=d.matcap)}function b(p,d){const x=n.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Rd(e,n,t,i){let a={},r={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,A){const T=A.program;i.uniformBlockBinding(x,T)}function l(x,A){let T=a[x.id];T===void 0&&(E(x),T=h(x),a[x.id]=T,x.addEventListener("dispose",p));const U=A.program;i.updateUBOMapping(x,U);const L=n.render.frame;r[x.id]!==L&&(u(x),r[x.id]=L)}function h(x){const A=m();x.__bindingPointIndex=A;const T=e.createBuffer(),U=x.__size,L=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,U,L),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,A,T),T}function m(){for(let x=0;x<s;x++)if(o.indexOf(x)===-1)return o.push(x),x;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const A=a[x.id],T=x.uniforms,U=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let L=0,I=T.length;L<I;L++){const v=Array.isArray(T[L])?T[L]:[T[L]];for(let M=0,Y=v.length;M<Y;M++){const w=v[M];if(g(w,L,M,U)===!0){const V=w.__offset,z=Array.isArray(w.value)?w.value:[w.value];let W=0;for(let K=0;K<z.length;K++){const B=z[K],O=b(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,V+W,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,W),W+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(x,A,T,U){const L=x.value,I=A+"_"+T;if(U[I]===void 0)return typeof L=="number"||typeof L=="boolean"?U[I]=L:U[I]=L.clone(),!0;{const v=U[I];if(typeof L=="number"||typeof L=="boolean"){if(v!==L)return U[I]=L,!0}else if(v.equals(L)===!1)return v.copy(L),!0}return!1}function E(x){const A=x.uniforms;let T=0;const U=16;for(let I=0,v=A.length;I<v;I++){const M=Array.isArray(A[I])?A[I]:[A[I]];for(let Y=0,w=M.length;Y<w;Y++){const V=M[Y],z=Array.isArray(V.value)?V.value:[V.value];for(let W=0,K=z.length;W<K;W++){const B=z[W],O=b(B),ie=T%U,re=ie%O.boundary,Me=ie+re;T+=re,Me!==0&&U-Me<O.storage&&(T+=U-Me),V.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=O.storage}}}const L=T%U;return L>0&&(T+=U-L),x.__size=T,x.__cache={},this}function b(x){const A={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(A.boundary=4,A.storage=4):x.isVector2?(A.boundary=8,A.storage=8):x.isVector3||x.isColor?(A.boundary=16,A.storage=12):x.isVector4?(A.boundary=16,A.storage=16):x.isMatrix3?(A.boundary=48,A.storage=48):x.isMatrix4?(A.boundary=64,A.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",x),A}function p(x){const A=x.target;A.removeEventListener("dispose",p);const T=o.indexOf(A.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(a[A.id]),delete a[A.id],delete r[A.id]}function d(){for(const x in a)e.deleteBuffer(a[x]);o=[],a={},r={}}return{bind:c,update:l,dispose:d}}const bd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rt=null;function Cd(){return Rt===null&&(Rt=new io(bd,16,16,Ln,Yt),Rt.name="DFG_LUT",Rt.minFilter=ht,Rt.magFilter=ht,Rt.wrapS=Gn,Rt.wrapT=Gn,Rt.generateMipmaps=!1,Rt.needsUpdate=!0),Rt}class fp{constructor(n={}){const{canvas:t=Za(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Lt}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=o;const b=g,p=new Set([aa,oa,sa]),d=new Set([Lt,tn,Vn,Cn,ca,la]),x=new Uint32Array(4),A=new Int32Array(4);let T=null,U=null;const L=[],I=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let Y=!1;this._outputColorSpace=Gt;let w=0,V=0,z=null,W=-1,K=null;const B=new gt,O=new gt;let ie=null;const re=new He(0);let Me=0,Ae=t.width,he=t.height,Fe=1,et=null,tt=null;const X=new gt(0,0,Ae,he),J=new gt(0,0,Ae,he);let ne=!1;const we=new ta;let Te=!1,be=!1;const lt=new It,Oe=new Le,ke=new gt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function it(){return z===null?Fe:1}let R=i;function ot(_,D){return t.getContext(_,D)}try{const _={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ja}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),R===null){const D="webgl2";if(R=ot(D,_),R===null)throw ot(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw Qe("WebGLRenderer: "+_.message),_}let Ve,$e,ge,S,f,P,k,q,H,ue,ee,xe,Re,$,j,de,me,ce,Ie,C,te,Q,fe;function Z(){Ve=new Lf(R),Ve.init(),te=new vd(R,Ve),$e=new Ef(R,Ve,n,te),ge=new _d(R,Ve),$e.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),S=new Df(R),f=new nd,P=new gd(R,Ve,ge,f,$e,te,S),k=new Cf(M),q=new Ns(R),Q=new vf(R,q),H=new Pf(R,q,S,Q),ue=new If(R,H,q,Q,S),ce=new Uf(R,$e,P),j=new xf(f),ee=new td(M,k,Ve,$e,Q,j),xe=new Ad(M,f),Re=new rd,$=new fd(Ve),me=new gf(M,k,ge,ue,E,c),de=new md(M,ue,$e),fe=new Rd(R,S,$e,ge),Ie=new Sf(R,Ve,S),C=new wf(R,Ve,S),S.programs=ee.programs,M.capabilities=$e,M.extensions=Ve,M.properties=f,M.renderLists=Re,M.shadowMap=de,M.state=ge,M.info=S}Z(),b!==Lt&&(v=new Nf(b,t.width,t.height,a,r));const G=new Md(M,R);this.xr=G,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const _=Ve.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ve.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(_){_!==void 0&&(Fe=_,this.setSize(Ae,he,!1))},this.getSize=function(_){return _.set(Ae,he)},this.setSize=function(_,D,F=!0){if(G.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=_,he=D,t.width=Math.floor(_*Fe),t.height=Math.floor(D*Fe),F===!0&&(t.style.width=_+"px",t.style.height=D+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(Ae*Fe,he*Fe).floor()},this.setDrawingBufferSize=function(_,D,F){Ae=_,he=D,Fe=F,t.width=Math.floor(_*F),t.height=Math.floor(D*F),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(b===Lt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(B)},this.getViewport=function(_){return _.copy(X)},this.setViewport=function(_,D,F,N){_.isVector4?X.set(_.x,_.y,_.z,_.w):X.set(_,D,F,N),ge.viewport(B.copy(X).multiplyScalar(Fe).round())},this.getScissor=function(_){return _.copy(J)},this.setScissor=function(_,D,F,N){_.isVector4?J.set(_.x,_.y,_.z,_.w):J.set(_,D,F,N),ge.scissor(O.copy(J).multiplyScalar(Fe).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(_){ge.setScissorTest(ne=_)},this.setOpaqueSort=function(_){et=_},this.setTransparentSort=function(_){tt=_},this.getClearColor=function(_){return _.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,F=!0){let N=0;if(_){let y=!1;if(z!==null){const oe=z.texture.format;y=p.has(oe)}if(y){const oe=z.texture.type,le=d.has(oe),se=me.getClearColor(),_e=me.getClearAlpha(),Se=se.r,Pe=se.g,ye=se.b;le?(x[0]=Se,x[1]=Pe,x[2]=ye,x[3]=_e,R.clearBufferuiv(R.COLOR,0,x)):(A[0]=Se,A[1]=Pe,A[2]=ye,A[3]=_e,R.clearBufferiv(R.COLOR,0,A))}else N|=R.COLOR_BUFFER_BIT}D&&(N|=R.DEPTH_BUFFER_BIT),F&&(N|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&R.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),me.dispose(),Re.dispose(),$.dispose(),f.dispose(),k.dispose(),ue.dispose(),Q.dispose(),fe.dispose(),ee.dispose(),G.dispose(),G.removeEventListener("sessionstart",bi),G.removeEventListener("sessionend",Ci),$t.stop()};function pe(_){_.preventDefault(),yi("WebGLRenderer: Context Lost."),Y=!0}function Ce(){yi("WebGLRenderer: Context Restored."),Y=!1;const _=S.autoReset,D=de.enabled,F=de.autoUpdate,N=de.needsUpdate,y=de.type;Z(),S.autoReset=_,de.enabled=D,de.autoUpdate=F,de.needsUpdate=N,de.type=y}function Ze(_){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function We(_){const D=_.target;D.removeEventListener("dispose",We),Nt(D)}function Nt(_){Ft(_),f.remove(_)}function Ft(_){const D=f.get(_).programs;D!==void 0&&(D.forEach(function(F){ee.releaseProgram(F)}),_.isShaderMaterial&&ee.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,F,N,y,oe){D===null&&(D=Ke);const le=y.isMesh&&y.matrixWorld.determinant()<0,se=za(_,D,F,N,y);ge.setMaterial(N,le);let _e=F.index,Se=1;if(N.wireframe===!0){if(_e=H.getWireframeAttribute(F),_e===void 0)return;Se=2}const Pe=F.drawRange,ye=F.attributes.position;let Ee=Pe.start*Se,ze=(Pe.start+Pe.count)*Se;oe!==null&&(Ee=Math.max(Ee,oe.start*Se),ze=Math.min(ze,(oe.start+oe.count)*Se)),_e!==null?(Ee=Math.max(Ee,0),ze=Math.min(ze,_e.count)):ye!=null&&(Ee=Math.max(Ee,0),ze=Math.min(ze,ye.count));const rt=ze-Ee;if(rt<0||rt===1/0)return;Q.setup(y,N,se,F,_e);let nt,Xe=Ie;if(_e!==null&&(nt=q.get(_e),Xe=C,Xe.setIndex(nt)),y.isMesh)N.wireframe===!0?(ge.setLineWidth(N.wireframeLinewidth*it()),Xe.setMode(R.LINES)):Xe.setMode(R.TRIANGLES);else if(y.isLine){let pt=N.linewidth;pt===void 0&&(pt=1),ge.setLineWidth(pt*it()),y.isLineSegments?Xe.setMode(R.LINES):y.isLineLoop?Xe.setMode(R.LINE_LOOP):Xe.setMode(R.LINE_STRIP)}else y.isPoints?Xe.setMode(R.POINTS):y.isSprite&&Xe.setMode(R.TRIANGLES);if(y.isBatchedMesh)if(y._multiDrawInstances!==null)na("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xe.renderMultiDrawInstances(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount,y._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Xe.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else{const pt=y._multiDrawStarts,ve=y._multiDrawCounts,Et=y._multiDrawCount,Be=_e?q.get(_e).bytesPerElement:1,Tt=f.get(N).currentProgram.getUniforms();for(let At=0;At<Et;At++)Tt.setValue(R,"_gl_DrawID",At),Xe.render(pt[At]/Be,ve[At])}else if(y.isInstancedMesh)Xe.renderInstances(Ee,rt,y.count);else if(F.isInstancedBufferGeometry){const pt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ve=Math.min(F.instanceCount,pt);Xe.renderInstances(Ee,rt,ve)}else Xe.render(Ee,rt)};function Ri(_,D,F){_.transparent===!0&&_.side===Pt&&_.forceSinglePass===!1?(_.side=vt,_.needsUpdate=!0,Dn(_,D,F),_.side=pn,_.needsUpdate=!0,Dn(_,D,F),_.side=Pt):Dn(_,D,F)}this.compile=function(_,D,F=null){F===null&&(F=_),U=$.get(F),U.init(D),I.push(U),F.traverseVisible(function(y){y.isLight&&y.layers.test(D.layers)&&(U.pushLight(y),y.castShadow&&U.pushShadow(y))}),_!==F&&_.traverseVisible(function(y){y.isLight&&y.layers.test(D.layers)&&(U.pushLight(y),y.castShadow&&U.pushShadow(y))}),U.setupLights();const N=new Set;return _.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;const oe=y.material;if(oe)if(Array.isArray(oe))for(let le=0;le<oe.length;le++){const se=oe[le];Ri(se,F,y),N.add(se)}else Ri(oe,F,y),N.add(oe)}),U=I.pop(),N},this.compileAsync=function(_,D,F=null){const N=this.compile(_,D,F);return new Promise(y=>{function oe(){if(N.forEach(function(le){f.get(le).currentProgram.isReady()&&N.delete(le)}),N.size===0){y(_);return}setTimeout(oe,10)}Ve.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let qn=null;function Wa(_){qn&&qn(_)}function bi(){$t.stop()}function Ci(){$t.start()}const $t=new Ia;$t.setAnimationLoop(Wa),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(_){qn=_,G.setAnimationLoop(_),_===null?$t.stop():$t.start()},G.addEventListener("sessionstart",bi),G.addEventListener("sessionend",Ci),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;const F=G.enabled===!0&&G.isPresenting===!0,N=v!==null&&(z===null||F)&&v.begin(M,z);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,D,z),U=$.get(_,I.length),U.init(D),I.push(U),lt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),we.setFromProjectionMatrix(lt,Ni,D.reversedDepth),be=this.localClippingEnabled,Te=j.init(this.clippingPlanes,be),T=Re.get(_,L.length),T.init(),L.push(T),G.enabled===!0&&G.isPresenting===!0){const le=M.xr.getDepthSensingMesh();le!==null&&Yn(le,D,-1/0,M.sortObjects)}Yn(_,D,0,M.sortObjects),T.finish(),M.sortObjects===!0&&T.sort(et,tt),Ue=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ue&&me.addToRenderList(T,_),this.info.render.frame++,Te===!0&&j.beginShadows();const y=U.state.shadowsArray;if(de.render(y,_,D),Te===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset(),(N&&v.hasRenderPass())===!1){const le=T.opaque,se=T.transmissive;if(U.setupLights(),D.isArrayCamera){const _e=D.cameras;if(se.length>0)for(let Se=0,Pe=_e.length;Se<Pe;Se++){const ye=_e[Se];Pi(le,se,_,ye)}Ue&&me.render(_);for(let Se=0,Pe=_e.length;Se<Pe;Se++){const ye=_e[Se];Li(T,_,ye,ye.viewport)}}else se.length>0&&Pi(le,se,_,D),Ue&&me.render(_),Li(T,_,D)}z!==null&&V===0&&(P.updateMultisampleRenderTarget(z),P.updateRenderTargetMipmap(z)),N&&v.end(M),_.isScene===!0&&_.onAfterRender(M,_,D),Q.resetDefaultState(),W=-1,K=null,I.pop(),I.length>0?(U=I[I.length-1],Te===!0&&j.setGlobalState(M.clippingPlanes,U.state.camera)):U=null,L.pop(),L.length>0?T=L[L.length-1]:T=null};function Yn(_,D,F,N){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)U.pushLight(_),_.castShadow&&U.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||we.intersectsSprite(_)){N&&ke.setFromMatrixPosition(_.matrixWorld).applyMatrix4(lt);const le=ue.update(_),se=_.material;se.visible&&T.push(_,le,se,F,ke.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||we.intersectsObject(_))){const le=ue.update(_),se=_.material;if(N&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ke.copy(_.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),ke.copy(le.boundingSphere.center)),ke.applyMatrix4(_.matrixWorld).applyMatrix4(lt)),Array.isArray(se)){const _e=le.groups;for(let Se=0,Pe=_e.length;Se<Pe;Se++){const ye=_e[Se],Ee=se[ye.materialIndex];Ee&&Ee.visible&&T.push(_,le,Ee,F,ke.z,ye)}}else se.visible&&T.push(_,le,se,F,ke.z,null)}}const oe=_.children;for(let le=0,se=oe.length;le<se;le++)Yn(oe[le],D,F,N)}function Li(_,D,F,N){const{opaque:y,transmissive:oe,transparent:le}=_;U.setupLightsView(F),Te===!0&&j.setGlobalState(M.clippingPlanes,F),N&&ge.viewport(B.copy(N)),y.length>0&&wn(y,D,F),oe.length>0&&wn(oe,D,F),le.length>0&&wn(le,D,F),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Pi(_,D,F,N){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[N.id]===void 0){const Ee=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[N.id]=new Dt(1,1,{generateMipmaps:!0,type:Ee?Yt:Lt,minFilter:Xt,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const oe=U.state.transmissionRenderTarget[N.id],le=N.viewport||B;oe.setSize(le.z*M.transmissionResolutionScale,le.w*M.transmissionResolutionScale);const se=M.getRenderTarget(),_e=M.getActiveCubeFace(),Se=M.getActiveMipmapLevel();M.setRenderTarget(oe),M.getClearColor(re),Me=M.getClearAlpha(),Me<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&me.render(F);const Pe=M.toneMapping;M.toneMapping=wt;const ye=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),U.setupLightsView(N),Te===!0&&j.setGlobalState(M.clippingPlanes,N),wn(_,F,N),P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let ze=0,rt=D.length;ze<rt;ze++){const nt=D[ze],{object:Xe,geometry:pt,material:ve,group:Et}=nt;if(ve.side===Pt&&Xe.layers.test(N.layers)){const Be=ve.side;ve.side=vt,ve.needsUpdate=!0,wi(Xe,F,N,pt,ve,Et),ve.side=Be,ve.needsUpdate=!0,Ee=!0}}Ee===!0&&(P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe))}M.setRenderTarget(se,_e,Se),M.setClearColor(re,Me),ye!==void 0&&(N.viewport=ye),M.toneMapping=Pe}function wn(_,D,F){const N=D.isScene===!0?D.overrideMaterial:null;for(let y=0,oe=_.length;y<oe;y++){const le=_[y],{object:se,geometry:_e,group:Se}=le;let Pe=le.material;Pe.allowOverride===!0&&N!==null&&(Pe=N),se.layers.test(F.layers)&&wi(se,D,F,_e,Pe,Se)}}function wi(_,D,F,N,y,oe){_.onBeforeRender(M,D,F,N,y,oe),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),y.onBeforeRender(M,D,F,N,_,oe),y.transparent===!0&&y.side===Pt&&y.forceSinglePass===!1?(y.side=vt,y.needsUpdate=!0,M.renderBufferDirect(F,D,N,y,_,oe),y.side=pn,y.needsUpdate=!0,M.renderBufferDirect(F,D,N,y,_,oe),y.side=Pt):M.renderBufferDirect(F,D,N,y,_,oe),_.onAfterRender(M,D,F,N,y,oe)}function Dn(_,D,F){D.isScene!==!0&&(D=Ke);const N=f.get(_),y=U.state.lights,oe=U.state.shadowsArray,le=y.state.version,se=ee.getParameters(_,y.state,oe,D,F),_e=ee.getProgramCacheKey(se);let Se=N.programs;N.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,N.fog=D.fog;const Pe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;N.envMap=k.get(_.envMap||N.environment,Pe),N.envMapRotation=N.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Se===void 0&&(_.addEventListener("dispose",We),Se=new Map,N.programs=Se);let ye=Se.get(_e);if(ye!==void 0){if(N.currentProgram===ye&&N.lightsStateVersion===le)return Ui(_,se),ye}else se.uniforms=ee.getUniforms(_),_.onBeforeCompile(se,M),ye=ee.acquireProgram(se,_e),Se.set(_e,ye),N.uniforms=se.uniforms;const Ee=N.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ee.clippingPlanes=j.uniform),Ui(_,se),N.needsLights=Ka(_),N.lightsStateVersion=le,N.needsLights&&(Ee.ambientLightColor.value=y.state.ambient,Ee.lightProbe.value=y.state.probe,Ee.directionalLights.value=y.state.directional,Ee.directionalLightShadows.value=y.state.directionalShadow,Ee.spotLights.value=y.state.spot,Ee.spotLightShadows.value=y.state.spotShadow,Ee.rectAreaLights.value=y.state.rectArea,Ee.ltc_1.value=y.state.rectAreaLTC1,Ee.ltc_2.value=y.state.rectAreaLTC2,Ee.pointLights.value=y.state.point,Ee.pointLightShadows.value=y.state.pointShadow,Ee.hemisphereLights.value=y.state.hemi,Ee.directionalShadowMatrix.value=y.state.directionalShadowMatrix,Ee.spotLightMatrix.value=y.state.spotLightMatrix,Ee.spotLightMap.value=y.state.spotLightMap,Ee.pointShadowMatrix.value=y.state.pointShadowMatrix),N.currentProgram=ye,N.uniformsList=null,ye}function Di(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=On.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Ui(_,D){const F=f.get(_);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function za(_,D,F,N,y){D.isScene!==!0&&(D=Ke),P.resetTextureUnits();const oe=D.fog,le=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?D.environment:null,se=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:St,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Se=k.get(N.envMap||le,_e),Pe=N.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ye=!!F.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ee=!!F.morphAttributes.position,ze=!!F.morphAttributes.normal,rt=!!F.morphAttributes.color;let nt=wt;N.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(nt=M.toneMapping);const Xe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pt=Xe!==void 0?Xe.length:0,ve=f.get(N),Et=U.state.lights;if(Te===!0&&(be===!0||_!==K)){const ft=_===K&&N.id===W;j.setState(N,_,ft)}let Be=!1;N.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Et.state.version||ve.outputColorSpace!==se||y.isBatchedMesh&&ve.batching===!1||!y.isBatchedMesh&&ve.batching===!0||y.isBatchedMesh&&ve.batchingColor===!0&&y.colorTexture===null||y.isBatchedMesh&&ve.batchingColor===!1&&y.colorTexture!==null||y.isInstancedMesh&&ve.instancing===!1||!y.isInstancedMesh&&ve.instancing===!0||y.isSkinnedMesh&&ve.skinning===!1||!y.isSkinnedMesh&&ve.skinning===!0||y.isInstancedMesh&&ve.instancingColor===!0&&y.instanceColor===null||y.isInstancedMesh&&ve.instancingColor===!1&&y.instanceColor!==null||y.isInstancedMesh&&ve.instancingMorph===!0&&y.morphTexture===null||y.isInstancedMesh&&ve.instancingMorph===!1&&y.morphTexture!==null||ve.envMap!==Se||N.fog===!0&&ve.fog!==oe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==j.numPlanes||ve.numIntersection!==j.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==ye||ve.morphTargets!==Ee||ve.morphNormals!==ze||ve.morphColors!==rt||ve.toneMapping!==nt||ve.morphTargetsCount!==pt)&&(Be=!0):(Be=!0,ve.__version=N.version);let Tt=ve.currentProgram;Be===!0&&(Tt=Dn(N,D,y));let At=!1,Zt=!1,rn=!1;const qe=Tt.getUniforms(),ut=ve.uniforms;if(ge.useProgram(Tt.program)&&(At=!0,Zt=!0,rn=!0),N.id!==W&&(W=N.id,Zt=!0),At||K!==_){ge.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),qe.setValue(R,"projectionMatrix",_.projectionMatrix),qe.setValue(R,"viewMatrix",_.matrixWorldInverse);const Wt=qe.map.cameraPosition;Wt!==void 0&&Wt.setValue(R,Oe.setFromMatrixPosition(_.matrixWorld)),$e.logarithmicDepthBuffer&&qe.setValue(R,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&qe.setValue(R,"isOrthographic",_.isOrthographicCamera===!0),K!==_&&(K=_,Zt=!0,rn=!0)}if(ve.needsLights&&(Et.state.directionalShadowMap.length>0&&qe.setValue(R,"directionalShadowMap",Et.state.directionalShadowMap,P),Et.state.spotShadowMap.length>0&&qe.setValue(R,"spotShadowMap",Et.state.spotShadowMap,P),Et.state.pointShadowMap.length>0&&qe.setValue(R,"pointShadowMap",Et.state.pointShadowMap,P)),y.isSkinnedMesh){qe.setOptional(R,y,"bindMatrix"),qe.setOptional(R,y,"bindMatrixInverse");const ft=y.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),qe.setValue(R,"boneTexture",ft.boneTexture,P))}y.isBatchedMesh&&(qe.setOptional(R,y,"batchingTexture"),qe.setValue(R,"batchingTexture",y._matricesTexture,P),qe.setOptional(R,y,"batchingIdTexture"),qe.setValue(R,"batchingIdTexture",y._indirectTexture,P),qe.setOptional(R,y,"batchingColorTexture"),y._colorsTexture!==null&&qe.setValue(R,"batchingColorTexture",y._colorsTexture,P));const kt=F.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&ce.update(y,F,Tt),(Zt||ve.receiveShadow!==y.receiveShadow)&&(ve.receiveShadow=y.receiveShadow,qe.setValue(R,"receiveShadow",y.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&D.environment!==null&&(ut.envMapIntensity.value=D.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=Cd()),Zt&&(qe.setValue(R,"toneMappingExposure",M.toneMappingExposure),ve.needsLights&&Xa(ut,rn),oe&&N.fog===!0&&xe.refreshFogUniforms(ut,oe),xe.refreshMaterialUniforms(ut,N,Fe,he,U.state.transmissionRenderTarget[_.id]),On.upload(R,Di(ve),ut,P)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(On.upload(R,Di(ve),ut,P),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&qe.setValue(R,"center",y.center),qe.setValue(R,"modelViewMatrix",y.modelViewMatrix),qe.setValue(R,"normalMatrix",y.normalMatrix),qe.setValue(R,"modelMatrix",y.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const ft=N.uniformsGroups;for(let Wt=0,an=ft.length;Wt<an;Wt++){const Ii=ft[Wt];fe.update(Ii,Tt),fe.bind(Ii,Tt)}}return Tt}function Xa(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Ka(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(_,D,F){const N=f.get(_);N.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),f.get(_.texture).__webglTexture=D,f.get(_.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:F,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){const F=f.get(_);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0};const qa=R.createFramebuffer();this.setRenderTarget=function(_,D=0,F=0){z=_,w=D,V=F;let N=null,y=!1,oe=!1;if(_){const se=f.get(_);if(se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(R.FRAMEBUFFER,se.__webglFramebuffer),B.copy(_.viewport),O.copy(_.scissor),ie=_.scissorTest,ge.viewport(B),ge.scissor(O),ge.setScissorTest(ie),W=-1;return}else if(se.__webglFramebuffer===void 0)P.setupRenderTarget(_);else if(se.__hasExternalTextures)P.rebindTextures(_,f.get(_.texture).__webglTexture,f.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Pe=_.depthTexture;if(se.__boundDepthTexture!==Pe){if(Pe!==null&&f.has(Pe)&&(_.width!==Pe.image.width||_.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(_)}}const _e=_.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(oe=!0);const Se=f.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Se[D])?N=Se[D][F]:N=Se[D],y=!0):_.samples>0&&P.useMultisampledRTT(_)===!1?N=f.get(_).__webglMultisampledFramebuffer:Array.isArray(Se)?N=Se[F]:N=Se,B.copy(_.viewport),O.copy(_.scissor),ie=_.scissorTest}else B.copy(X).multiplyScalar(Fe).floor(),O.copy(J).multiplyScalar(Fe).floor(),ie=ne;if(F!==0&&(N=qa),ge.bindFramebuffer(R.FRAMEBUFFER,N)&&ge.drawBuffers(_,N),ge.viewport(B),ge.scissor(O),ge.setScissorTest(ie),y){const se=f.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+D,se.__webglTexture,F)}else if(oe){const se=D;for(let _e=0;_e<_.textures.length;_e++){const Se=f.get(_.textures[_e]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+_e,Se.__webglTexture,F,se)}}else if(_!==null&&F!==0){const se=f.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,se.__webglTexture,F)}W=-1},this.readRenderTargetPixels=function(_,D,F,N,y,oe,le,se=0){if(!(_&&_.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=f.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&le!==void 0&&(_e=_e[le]),_e){ge.bindFramebuffer(R.FRAMEBUFFER,_e);try{const Se=_.textures[se],Pe=Se.format,ye=Se.type;if(_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+se),!$e.textureFormatReadable(Pe)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(ye)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-N&&F>=0&&F<=_.height-y&&R.readPixels(D,F,N,y,te.convert(Pe),te.convert(ye),oe)}finally{const Se=z!==null?f.get(z).__webglFramebuffer:null;ge.bindFramebuffer(R.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(_,D,F,N,y,oe,le,se=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=f.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&le!==void 0&&(_e=_e[le]),_e)if(D>=0&&D<=_.width-N&&F>=0&&F<=_.height-y){ge.bindFramebuffer(R.FRAMEBUFFER,_e);const Se=_.textures[se],Pe=Se.format,ye=Se.type;if(_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+se),!$e.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ee),R.bufferData(R.PIXEL_PACK_BUFFER,oe.byteLength,R.STREAM_READ),R.readPixels(D,F,N,y,te.convert(Pe),te.convert(ye),0);const ze=z!==null?f.get(z).__webglFramebuffer:null;ge.bindFramebuffer(R.FRAMEBUFFER,ze);const rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Qa(R,rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ee),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,oe),R.deleteBuffer(Ee),R.deleteSync(rt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,F=0){const N=Math.pow(2,-F),y=Math.floor(_.image.width*N),oe=Math.floor(_.image.height*N),le=D!==null?D.x:0,se=D!==null?D.y:0;P.setTexture2D(_,0),R.copyTexSubImage2D(R.TEXTURE_2D,F,0,0,le,se,y,oe),ge.unbindTexture()};const Ya=R.createFramebuffer(),$a=R.createFramebuffer();this.copyTextureToTexture=function(_,D,F=null,N=null,y=0,oe=0){let le,se,_e,Se,Pe,ye,Ee,ze,rt;const nt=_.isCompressedTexture?_.mipmaps[oe]:_.image;if(F!==null)le=F.max.x-F.min.x,se=F.max.y-F.min.y,_e=F.isBox3?F.max.z-F.min.z:1,Se=F.min.x,Pe=F.min.y,ye=F.isBox3?F.min.z:0;else{const ut=Math.pow(2,-y);le=Math.floor(nt.width*ut),se=Math.floor(nt.height*ut),_.isDataArrayTexture?_e=nt.depth:_.isData3DTexture?_e=Math.floor(nt.depth*ut):_e=1,Se=0,Pe=0,ye=0}N!==null?(Ee=N.x,ze=N.y,rt=N.z):(Ee=0,ze=0,rt=0);const Xe=te.convert(D.format),pt=te.convert(D.type);let ve;D.isData3DTexture?(P.setTexture3D(D,0),ve=R.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(P.setTexture2DArray(D,0),ve=R.TEXTURE_2D_ARRAY):(P.setTexture2D(D,0),ve=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,D.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,D.unpackAlignment);const Et=R.getParameter(R.UNPACK_ROW_LENGTH),Be=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Tt=R.getParameter(R.UNPACK_SKIP_PIXELS),At=R.getParameter(R.UNPACK_SKIP_ROWS),Zt=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,nt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Se),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ye);const rn=_.isDataArrayTexture||_.isData3DTexture,qe=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){const ut=f.get(_),kt=f.get(D),ft=f.get(ut.__renderTarget),Wt=f.get(kt.__renderTarget);ge.bindFramebuffer(R.READ_FRAMEBUFFER,ft.__webglFramebuffer),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let an=0;an<_e;an++)rn&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,f.get(_).__webglTexture,y,ye+an),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,f.get(D).__webglTexture,oe,rt+an)),R.blitFramebuffer(Se,Pe,le,se,Ee,ze,le,se,R.DEPTH_BUFFER_BIT,R.NEAREST);ge.bindFramebuffer(R.READ_FRAMEBUFFER,null),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(y!==0||_.isRenderTargetTexture||f.has(_)){const ut=f.get(_),kt=f.get(D);ge.bindFramebuffer(R.READ_FRAMEBUFFER,Ya),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,$a);for(let ft=0;ft<_e;ft++)rn?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ut.__webglTexture,y,ye+ft):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ut.__webglTexture,y),qe?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,kt.__webglTexture,oe,rt+ft):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,kt.__webglTexture,oe),y!==0?R.blitFramebuffer(Se,Pe,le,se,Ee,ze,le,se,R.COLOR_BUFFER_BIT,R.NEAREST):qe?R.copyTexSubImage3D(ve,oe,Ee,ze,rt+ft,Se,Pe,le,se):R.copyTexSubImage2D(ve,oe,Ee,ze,Se,Pe,le,se);ge.bindFramebuffer(R.READ_FRAMEBUFFER,null),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else qe?_.isDataTexture||_.isData3DTexture?R.texSubImage3D(ve,oe,Ee,ze,rt,le,se,_e,Xe,pt,nt.data):D.isCompressedArrayTexture?R.compressedTexSubImage3D(ve,oe,Ee,ze,rt,le,se,_e,Xe,nt.data):R.texSubImage3D(ve,oe,Ee,ze,rt,le,se,_e,Xe,pt,nt):_.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,oe,Ee,ze,le,se,Xe,pt,nt.data):_.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,oe,Ee,ze,nt.width,nt.height,Xe,nt.data):R.texSubImage2D(R.TEXTURE_2D,oe,Ee,ze,le,se,Xe,pt,nt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Et),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Be),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Tt),R.pixelStorei(R.UNPACK_SKIP_ROWS,At),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Zt),oe===0&&D.generateMipmaps&&R.generateMipmap(ve),ge.unbindTexture()},this.initRenderTarget=function(_){f.get(_).__webglFramebuffer===void 0&&P.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?P.setTextureCube(_,0):_.isData3DTexture?P.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?P.setTexture2DArray(_,0):P.setTexture2D(_,0),ge.unbindTexture()},this.resetState=function(){w=0,V=0,z=null,ge.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(n),t.unpackColorSpace=Je._getUnpackColorSpace()}}function up(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},o={},s=e[0].morphTargetsRelative,c=new nn;let l=0;for(let h=0;h<e.length;++h){const m=e[h];let u=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in m.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(m.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(s!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in m.morphAttributes){if(!a.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(m.morphAttributes[g])}if(n){let g;if(t)g=m.index.count;else if(m.attributes.position!==void 0)g=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0;const m=[];for(let u=0;u<e.length;++u){const g=e[u].index;for(let E=0;E<g.count;++E)m.push(g.getX(E)+h);h+=e[u].attributes.position.count}c.setIndex(m)}for(const h in r){const m=Yr(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,m)}for(const h in o){const m=o[h][0].length;if(m===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<m;++u){const g=[];for(let b=0;b<o[h].length;++b)g.push(o[h][b][u]);const E=Yr(g);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(E)}}return c}function Yr(e){let n,t,i,a=-1,r=0;for(let l=0;l<e.length;++l){const h=e[l];if(n===void 0&&(n=h.array.constructor),n!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new n(r),s=new Ut(o,t,i);let c=0;for(let l=0;l<e.length;++l){const h=e[l];if(h.isInterleavedBufferAttribute){const m=c/t;for(let u=0,g=h.count;u<g;u++)for(let E=0;E<t;E++){const b=h.getComponent(u,E);s.setComponent(u+m,E,b)}}else o.set(h.array,c);c+=h.count*t}return a!==void 0&&(s.gpuType=a),s}function $r(e,n){if(n===us)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===_i||n===Ra){let t=e.getIndex();if(t===null){const o=[],s=e.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)o.push(c);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===_i)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}const Sn=new Le;function xt(e,n,t,i,a,r){const o=2*Math.PI*a/4,s=Math.max(r-2*a,0),c=Math.PI/4;Sn.copy(n),Sn[i]=0,Sn.normalize();const l=.5*o/(o+s),h=1-Sn.angleTo(e)/c;return Math.sign(Sn[t])===1?h*l:s/(o+s)+l+l*(1-h)}class Ga extends Pn{constructor(n=1,t=1,i=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(n/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:a,radius:r},o===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const c=new Le,l=new Le,h=new Le(n,t,i).divideScalar(2).subScalar(r),m=this.attributes.position.array,u=this.attributes.normal.array,g=this.attributes.uv.array,E=m.length/6,b=new Le,p=.5/o;for(let d=0,x=0;d<m.length;d+=3,x+=2)switch(c.fromArray(m,d),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),m[d+0]=h.x*Math.sign(c.x)+l.x*r,m[d+1]=h.y*Math.sign(c.y)+l.y*r,m[d+2]=h.z*Math.sign(c.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/E)){case 0:b.set(1,0,0),g[x+0]=xt(b,l,"z","y",r,i),g[x+1]=1-xt(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),g[x+0]=1-xt(b,l,"z","y",r,i),g[x+1]=1-xt(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),g[x+0]=1-xt(b,l,"x","z",r,n),g[x+1]=xt(b,l,"z","x",r,i);break;case 3:b.set(0,-1,0),g[x+0]=1-xt(b,l,"x","z",r,n),g[x+1]=1-xt(b,l,"z","x",r,i);break;case 4:b.set(0,0,1),g[x+0]=1-xt(b,l,"x","y",r,n),g[x+1]=1-xt(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),g[x+0]=xt(b,l,"x","y",r,n),g[x+1]=1-xt(b,l,"y","x",r,t);break}}static fromJSON(n){return new Ga(n.width,n.height,n.depth,n.segments,n.radius)}}class dp extends ds{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const n=new Pn;n.deleteAttribute("uv");const t=new kn({side:vt}),i=new kn,a=new ba(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const r=new dt(n,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Ca(n,i,6),s=new Ai;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),o.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),o.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),o.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),o.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),o.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),o.setMatrixAt(5,s.matrix),this.add(o);const c=new dt(n,sn(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new dt(n,sn(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new dt(n,sn(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const m=new dt(n,sn(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const u=new dt(n,sn(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const g=new dt(n,sn(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const n=new Set;this.traverse(t=>{t.isMesh&&(n.add(t.geometry),n.add(t.material))});for(const t of n)t.dispose()}}function sn(e){return new ps({color:0,emissive:16777215,emissiveIntensity:e})}function Ld(e){const n=new Map,t=new Map,i=e.clone();return Ha(e,i,function(a,r){n.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,o=n.get(a),s=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=s.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Ha(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)Ha(e.children[i],n.children[i],t)}class pp extends La{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Id(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Zr(t,Ne.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zr(t,Ne.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kd(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Rn.extractUrlBase(n);o=Rn.resolveURL(l,this.path)}else o=Rn.extractUrlBase(n);this.manager.itemStart(n);const s=function(l){a?a(l):console.error(l),r.manager.itemError(n),r.manager.itemEnd(n)},c=new Wn(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(n)},s)}catch(h){s(h)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},s={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===Va){try{o[Ne.KHR_BINARY_GLTF]=new qd(n)}catch(m){a&&a(m);return}r=JSON.parse(o[Ne.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new op(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const m=this.pluginCallbacks[h](l);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[m.name]=m,o[m.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const m=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(m){case Ne.KHR_MATERIALS_UNLIT:o[m]=new Dd;break;case Ne.KHR_DRACO_MESH_COMPRESSION:o[m]=new Yd(r,this.dracoLoader);break;case Ne.KHR_TEXTURE_TRANSFORM:o[m]=new $d;break;case Ne.KHR_MESH_QUANTIZATION:o[m]=new Zd;break;default:u.indexOf(m)>=0&&s[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}l.setExtensions(o),l.setPlugins(s),l.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function Pd(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function at(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ne={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class wd{constructor(n){this.parser=n,this.name=Ne.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let l;const h=new He(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],St);const m=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ms(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ba(h),l.distance=m;break;case"spot":l=new hs(h),l.distance=m,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),bt(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+n),a=Promise.resolve(l),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return i._getNodeRef(t.cache,s,c)})}}class Dd{constructor(){this.name=Ne.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(n,t,i){const a=[];n.color=new He(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],St),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,Gt))}return Promise.all(a)}}class Ud{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Id{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new mt(r,r)}return Promise.all(a)}}class yd{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_DISPERSION}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Nd{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Fd{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_SHEEN}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],St)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Gt)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Od{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class Bd{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_VOLUME}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],St),Promise.all(a)}}class Gd{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_IOR}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}}class Hd{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_SPECULAR}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],St),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Gt)),Promise.all(a)}}class Vd{constructor(n){this.parser=n,this.name=Ne.EXT_MATERIALS_BUMP}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class kd{constructor(n){this.parser=n,this.name=Ne.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return at(this.parser,n,this.name)!==null?yt:null}extendMaterialParams(n,t){const i=at(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Wd{constructor(n){this.parser=n,this.name=Ne.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class zd{constructor(n){this.parser=n,this.name=Ne.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],s=a.images[o.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,o.source,c)}}class Xd{constructor(n){this.parser=n,this.name=Ne.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],s=a.images[o.source];let c=i.textureLoader;if(s.uri){const l=i.options.manager.getHandler(s.uri);l!==null&&(c=l)}return i.loadTextureImage(n,o.source,c)}}class Zr{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const c=a.byteOffset||0,l=a.byteLength||0,h=a.count,m=a.byteStride,u=new Uint8Array(s,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,m,u,a.mode,a.filter).then(function(g){return g.buffer}):o.ready.then(function(){const g=new ArrayBuffer(h*m);return o.decodeGltfBuffer(new Uint8Array(g),h,m,u,a.mode,a.filter),g})})}else return null}}class Kd{constructor(n){this.name=Ne.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const l of a.primitives)if(l.mode!==Mt.TRIANGLES&&l.mode!==Mt.TRIANGLE_STRIP&&l.mode!==Mt.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=i.extensions[this.name].attributes,s=[],c={};for(const l in o)s.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(l=>{const h=l.pop(),m=h.isGroup?h.children:[h],u=l[0].count,g=[];for(const E of m){const b=new It,p=new Le,d=new Pa,x=new Le(1,1,1),A=new Ca(E.geometry,E.material,u);for(let T=0;T<u;T++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,T),c.SCALE&&x.fromBufferAttribute(c.SCALE,T),A.setMatrixAt(T,b.compose(p,d,x));for(const T in c)if(T==="_COLOR_0"){const U=c[T];A.instanceColor=new _s(U.array,U.itemSize,U.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&E.geometry.setAttribute(T,c[T]);Ai.prototype.copy.call(A,E),this.parser.assignFinalMaterial(A),g.push(A)}return h.isGroup?(h.clear(),h.add(...g),h):g[0]}))}}const Va="glTF",En=12,jr={JSON:1313821514,BIN:5130562};class qd{constructor(n){this.name=Ne.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,En),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Va)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-En,r=new DataView(n,En);let o=0;for(;o<a;){const s=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===jr.JSON){const l=new Uint8Array(n,En+o,s);this.content=i.decode(l)}else if(c===jr.BIN){const l=En+o;this.body=n.slice(l,l+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Yd{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ne.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,s={},c={},l={};for(const h in o){const m=Si[h]||h.toLowerCase();s[m]=o[h]}for(const h in n.attributes){const m=Si[h]||h.toLowerCase();if(o[h]!==void 0){const u=i.accessors[n.attributes[h]],g=un[u.componentType];l[m]=g.name,c[m]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(m,u){a.decodeDracoFile(h,function(g){for(const E in g.attributes){const b=g.attributes[E],p=c[E];p!==void 0&&(b.normalized=p)}m(g)},s,l,St,u)})})}}class $d{constructor(){this.name=Ne.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Zd{constructor(){this.name=Ne.KHR_MESH_QUANTIZATION}}class ka extends Us{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=s*2,l=s*3,h=a-t,m=(i-t)/h,u=m*m,g=u*m,E=n*l,b=E-l,p=-2*g+3*u,d=g-u,x=1-p,A=d-u+m;for(let T=0;T!==s;T++){const U=o[b+T+s],L=o[b+T+c]*h,I=o[E+T+s],v=o[E+T]*h;r[T]=x*U+A*L+p*I+d*v}return r}}const jd=new Pa;class Qd extends ka{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return jd.fromArray(r).normalize().toArray(r),r}}const Mt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},un={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qr={9728:Bt,9729:ht,9984:ra,9985:yn,9986:xn,9987:Xt},Jr={33071:Gn,33648:ia,10497:Hn},fi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Si={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jd={CUBICSPLINE:void 0,LINEAR:Da,STEP:Ds},ui={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ep(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pn})),e.DefaultMaterial}function Jt(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function bt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function tp(e,n,t){let i=!1,a=!1,r=!1;for(let l=0,h=n.length;l<h;l++){const m=n[l];if(m.POSITION!==void 0&&(i=!0),m.NORMAL!==void 0&&(a=!0),m.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],s=[],c=[];for(let l=0,h=n.length;l<h;l++){const m=n[l];if(i){const u=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):e.attributes.position;o.push(u)}if(a){const u=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):e.attributes.normal;s.push(u)}if(r){const u=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):e.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(l){const h=l[0],m=l[1],u=l[2];return i&&(e.morphAttributes.position=h),a&&(e.morphAttributes.normal=m),r&&(e.morphAttributes.color=u),e.morphTargetsRelative=!0,e})}function np(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ip(e){let n;const t=e.extensions&&e.extensions[Ne.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+di(t.attributes):n=e.indices+":"+di(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+di(e.targets[i]);return n}function di(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Ei(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const ap=new It;class op{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Pd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const c=s.match(/Version\/(\d+)/);a=i&&c?parseInt(c[1],10):-1,r=s.indexOf("Firefox")>-1,o=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&o<98?this.textureLoader=new gs(this.options.manager):this.textureLoader=new vs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const s={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return Jt(r,s,a),bt(s,a),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(const c of s.scenes)c.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let s=0,c=o.length;s<c;s++)n[o[s]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,s)=>{const c=this.associations.get(o);c!=null&&this.associations.set(s,c);for(const[l,h]of o.children.entries())r(h,s.children[l])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ne.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(Rn.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=fi[a.type],s=un[a.componentType],c=a.normalized===!0,l=new s(a.count*o);return Promise.resolve(new Ut(l,o,c))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const s=o[0],c=fi[a.type],l=un[a.componentType],h=l.BYTES_PER_ELEMENT,m=h*c,u=a.byteOffset||0,g=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,E=a.normalized===!0;let b,p;if(g&&g!==m){const d=Math.floor(u/g),x="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+d+":"+a.count;let A=t.cache.get(x);A||(b=new l(s,d*g,a.count*g/h),A=new wa(b,g/h),t.cache.add(x,A)),p=new Ua(A,c,u%g/h,E)}else s===null?b=new l(a.count*c):b=new l(s,u,a.count*c),p=new Ut(b,c,E);if(a.sparse!==void 0){const d=fi.SCALAR,x=un[a.sparse.indices.componentType],A=a.sparse.indices.byteOffset||0,T=a.sparse.values.byteOffset||0,U=new x(o[1],A,a.sparse.count*d),L=new l(o[2],T,a.sparse.count*c);s!==null&&(p=new Ut(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let I=0,v=U.length;I<v;I++){const M=U[I];if(p.setX(M,L[I*c]),c>=2&&p.setY(M,L[I*c+1]),c>=3&&p.setZ(M,L[I*c+2]),c>=4&&p.setW(M,L[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=E}return p})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let s=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(s=c)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],s=r.images[t],c=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||s.name||"",h.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(h.name=s.uri);const u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Qr[u.magFilter]||ht,h.minFilter=Qr[u.minFilter]||Xt,h.wrapS=Jr[u.wrapS]||Hn,h.wrapT=Jr[u.wrapT]||Hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==ht,a.associations.set(h,{textures:n}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(m=>m.clone());const o=a.images[n],s=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(m){l=!0;const u=new Blob([m],{type:o.mimeType});return c=s.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(m){return new Promise(function(u,g){let E=u;t.isImageBitmapLoader===!0&&(E=function(b){const p=new mi(b);p.needsUpdate=!0,u(p)}),t.load(Rn.resolveURL(m,r.path),E,void 0,g)})}).then(function(m){return l===!0&&s.revokeObjectURL(c),bt(m,o),m.userData.mimeType=o.mimeType||rp(o.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),m});return this.sourceCache[n]=h,h}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ne.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Ne.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const c=r.associations.get(o);o=r.extensions[Ne.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),r.associations.set(o,c)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new Ss,ni.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(s,c)),i=c}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let c=this.cache.get(s);c||(c=new Es,ni.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(s,c)),i=c}if(a||r||o){let s="ClonedMaterial:"+i.uuid+":";a&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return kn}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const s={},c=r.extensions||{},l=[];if(c[Ne.KHR_MATERIALS_UNLIT]){const m=a[Ne.KHR_MATERIALS_UNLIT];o=m.getMaterialType(),l.push(m.extendParams(s,r,t))}else{const m=r.pbrMetallicRoughness||{};if(s.color=new He(1,1,1),s.opacity=1,Array.isArray(m.baseColorFactor)){const u=m.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],St),s.opacity=u[3]}m.baseColorTexture!==void 0&&l.push(t.assignTexture(s,"map",m.baseColorTexture,Gt)),s.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,s.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,"metalnessMap",m.metallicRoughnessTexture)),l.push(t.assignTexture(s,"roughnessMap",m.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(n)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=Pt);const h=r.alphaMode||ui.OPAQUE;if(h===ui.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,h===ui.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ln&&(l.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new mt(1,1),r.normalTexture.scale!==void 0)){const m=r.normalTexture.scale;s.normalScale.set(m,m)}if(r.occlusionTexture!==void 0&&o!==ln&&(l.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ln){const m=r.emissiveFactor;s.emissive=new He().setRGB(m[0],m[1],m[2],St)}return r.emissiveTexture!==void 0&&o!==ln&&l.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(l).then(function(){const m=new o(s);return r.name&&(m.name=r.name),bt(m,r),t.associations.set(m,{materials:n}),r.extensions&&Jt(a,m,r),m})}createUniqueName(n){const t=xs.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(s){return i[Ne.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(c){return ea(c,s,t)})}const o=[];for(let s=0,c=n.length;s<c;s++){const l=n[s],h=ip(l),m=a[h];if(m)o.push(m.promise);else{let u;l.extensions&&l.extensions[Ne.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=ea(new nn,l,t),a[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,s=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?ep(this.cache):this.getDependency("material",o[c].material);s.push(h)}return s.push(t.loadGeometries(o)),Promise.all(s).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],m=[];for(let g=0,E=h.length;g<E;g++){const b=h[g],p=o[g];let d;const x=l[g];if(p.mode===Mt.TRIANGLES||p.mode===Mt.TRIANGLE_STRIP||p.mode===Mt.TRIANGLE_FAN||p.mode===void 0)d=r.isSkinnedMesh===!0?new Ms(b,x):new dt(b,x),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Mt.TRIANGLE_STRIP?d.geometry=$r(d.geometry,Ra):p.mode===Mt.TRIANGLE_FAN&&(d.geometry=$r(d.geometry,_i));else if(p.mode===Mt.LINES)d=new Ts(b,x);else if(p.mode===Mt.LINE_STRIP)d=new As(b,x);else if(p.mode===Mt.LINE_LOOP)d=new Rs(b,x);else if(p.mode===Mt.POINTS)d=new bs(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&np(d,r),d.name=t.createUniqueName(r.name||"mesh_"+n),bt(d,r),p.extensions&&Jt(a,d,p),t.assignFinalMaterial(d),m.push(d)}for(let g=0,E=m.length;g<E;g++)t.associations.set(m[g],{meshes:n,primitives:g});if(m.length===1)return r.extensions&&Jt(a,m[0],r),m[0];const u=new ii;r.extensions&&Jt(a,u,r),t.associations.set(u,{meshes:n});for(let g=0,E=m.length;g<E;g++)u.add(m[g]);return u})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new An(Cs.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new xi(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,s=[],c=[];for(let l=0,h=o.length;l<h;l++){const m=o[l];if(m){s.push(m);const u=new It;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ls(s,c)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],s=[],c=[],l=[],h=[];for(let m=0,u=a.channels.length;m<u;m++){const g=a.channels[m],E=a.samplers[g.sampler],b=g.target,p=b.node,d=a.parameters!==void 0?a.parameters[E.input]:E.input,x=a.parameters!==void 0?a.parameters[E.output]:E.output;b.node!==void 0&&(o.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",x)),l.push(E),h.push(b))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(m){const u=m[0],g=m[1],E=m[2],b=m[3],p=m[4],d=[];for(let A=0,T=u.length;A<T;A++){const U=u[A],L=g[A],I=E[A],v=b[A],M=p[A];if(U===void 0)continue;U.updateMatrix&&U.updateMatrix();const Y=i._createAnimationTracks(U,L,I,v,M);if(Y)for(let w=0;w<Y.length;w++)d.push(Y[w])}const x=new Ps(r,void 0,d);return bt(x,a),x})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let c=0,l=a.weights.length;c<l;c++)s.morphTargetInfluences[c]=a.weights[c]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],s=a.children||[];for(let l=0,h=s.length;l<h;l++)o.push(i.getDependency("node",s[l]));const c=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],m=l[1],u=l[2];u!==null&&h.traverse(function(g){g.isSkinnedMesh&&g.bind(u,ap)});for(let g=0,E=m.length;g<E;g++)h.add(m[g]);if(h.userData.pivot!==void 0&&m.length>0){const g=h.userData.pivot,E=m[0];h.pivot=new Le().fromArray(g),h.position.x-=g[0],h.position.y-=g[1],h.position.z-=g[2],E.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",s=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(n)});return c&&s.push(c),r.camera!==void 0&&s.push(a.getDependency("camera",r.camera).then(function(l){return a._getNodeRef(a.cameraCache,r.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(n)}).forEach(function(l){s.push(l)}),this.nodeCache[n]=Promise.all(s).then(function(l){let h;if(r.isBone===!0?h=new ws:l.length>1?h=new ii:l.length===1?h=l[0]:h=new Ai,h!==l[0])for(let m=0,u=l.length;m<u;m++)h.add(l[m]);if(r.name&&(h.userData.name=r.name,h.name=o),bt(h,r),r.extensions&&Jt(i,h,r),r.matrix!==void 0){const m=new It;m.fromArray(r.matrix),h.applyMatrix4(m)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!a.associations.has(h))a.associations.set(h,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const m=a.associations.get(h);a.associations.set(h,{...m})}return a.associations.get(h).nodes=n,h}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new ii;i.name&&(r.name=a.createUniqueName(i.name)),bt(r,i),i.extensions&&Jt(t,r,i);const o=i.nodes||[],s=[];for(let c=0,l=o.length;c<l;c++)s.push(a.getDependency("node",o[c]));return Promise.all(s).then(function(c){for(let h=0,m=c.length;h<m;h++){const u=c[h];u.parent!==null?r.add(Ld(u)):r.add(u)}const l=h=>{const m=new Map;for(const[u,g]of a.associations)(u instanceof ni||u instanceof mi)&&m.set(u,g);return h.traverse(u=>{const g=a.associations.get(u);g!=null&&m.set(u,g)}),m};return a.associations=l(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],s=n.name?n.name:n.uuid,c=[];zt[r.path]===zt.weights?n.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(s);let l;switch(zt[r.path]){case zt.weights:l=Tr;break;case zt.rotation:l=Ar;break;case zt.translation:case zt.scale:l=Mr;break;default:i.itemSize===1?l=Tr:l=Mr;break}const h=a.interpolation!==void 0?Jd[a.interpolation]:Da,m=this._getArrayFromAccessor(i);for(let u=0,g=c.length;u<g;u++){const E=new l(c[u]+"."+zt[r.path],t.array,m,h);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),o.push(E)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Ei(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof Ar?Qd:ka;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function sp(e,n,t){const i=n.attributes,a=new Is;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],c=s.min,l=s.max;if(c!==void 0&&l!==void 0){if(a.set(new Le(c[0],c[1],c[2]),new Le(l[0],l[1],l[2])),s.normalized){const h=Ei(un[s.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new Le,c=new Le;for(let l=0,h=r.length;l<h;l++){const m=r[l];if(m.POSITION!==void 0){const u=t.json.accessors[m.POSITION],g=u.min,E=u.max;if(g!==void 0&&E!==void 0){if(c.setX(Math.max(Math.abs(g[0]),Math.abs(E[0]))),c.setY(Math.max(Math.abs(g[1]),Math.abs(E[1]))),c.setZ(Math.max(Math.abs(g[2]),Math.abs(E[2]))),u.normalized){const b=Ei(un[u.componentType]);c.multiplyScalar(b)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(s)}e.boundingBox=a;const o=new ys;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function ea(e,n,t){const i=n.attributes,a=[];function r(o,s){return t.getDependency("accessor",o).then(function(c){e.setAttribute(s,c)})}for(const o in i){const s=Si[o]||o.toLowerCase();s in e.attributes||a.push(r(i[o],s))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});a.push(o)}return Je.workingColorSpace!==St&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),bt(e,n),sp(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?tp(e,n.targets,t):e})}const pi=new WeakMap;class hp extends La{constructor(n){super(n),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(n){return this.decoderPath=n,this}setDecoderConfig(n){return this.decoderConfig=n,this}setWorkerLimit(n){return this.workerLimit=n,this}load(n,t,i,a){const r=new Wn(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(n,o=>{this.parse(o,t,a)},i,a)}parse(n,t,i=()=>{}){this.decodeDracoFile(n,t,null,null,Gt,i).catch(i)}decodeDracoFile(n,t,i,a,r=St,o=()=>{}){const s={attributeIDs:i||this.defaultAttributeIDs,attributeTypes:a||this.defaultAttributeTypes,useUniqueIDs:!!i,vertexColorSpace:r};return this.decodeGeometry(n,s).then(t).catch(o)}decodeGeometry(n,t){const i=JSON.stringify(t);if(pi.has(n)){const c=pi.get(n);if(c.key===i)return c.promise;if(n.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let a;const r=this.workerNextTaskID++,o=n.byteLength,s=this._getWorker(r,o).then(c=>(a=c,new Promise((l,h)=>{a._callbacks[r]={resolve:l,reject:h},a.postMessage({type:"decode",id:r,taskConfig:t,buffer:n},[n])}))).then(c=>this._createGeometry(c.geometry));return s.catch(()=>!0).then(()=>{a&&r&&this._releaseTask(a,r)}),pi.set(n,{key:i,promise:s}),s}_createGeometry(n){const t=new nn;n.index&&t.setIndex(new Ut(n.index.array,1));for(let i=0;i<n.attributes.length;i++){const{name:a,array:r,itemSize:o,stride:s,vertexColorSpace:c}=n.attributes[i];let l;if(o===s)l=new Ut(r,o);else{const h=new wa(r,s);l=new Ua(h,o,0)}a==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(r instanceof Float32Array)),t.setAttribute(a,l)}return t}_assignVertexColorSpace(n,t){if(t!==Gt)return;const i=new He;for(let a=0,r=n.count;a<r;a++)i.fromBufferAttribute(n,a),Je.colorSpaceToWorking(i,Gt),n.setXYZ(a,i.r,i.g,i.b)}_loadLibrary(n,t){const i=new Wn(this.manager);return i.setPath(this.decoderPath),i.setResponseType(t),i.setWithCredentials(this.withCredentials),new Promise((a,r)=>{i.load(n,a,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const n=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return n?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(i=>{const a=i[0];n||(this.decoderConfig.wasmBinary=i[1]);const r=cp.toString(),o=["/* draco decoder */",a,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(n,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const a=new Worker(this.workerSourceURL);a._callbacks={},a._taskCosts={},a._taskLoad=0,a.postMessage({type:"init",decoderConfig:this.decoderConfig}),a.onmessage=function(r){const o=r.data;switch(o.type){case"decode":a._callbacks[o.id].resolve(o);break;case"error":a._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(a)}else this.workerPool.sort(function(a,r){return a._taskLoad>r._taskLoad?-1:1});const i=this.workerPool[this.workerPool.length-1];return i._taskCosts[n]=t,i._taskLoad+=t,i})}_releaseTask(n,t){n._taskLoad-=n._taskCosts[t],delete n._callbacks[t],delete n._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(n=>n._taskLoad))}dispose(){for(let n=0;n<this.workerPool.length;++n)this.workerPool[n].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function cp(){let e,n;onmessage=function(o){const s=o.data;switch(s.type){case"init":e=s.decoderConfig,n=new Promise(function(h){e.onModuleLoaded=function(m){h({draco:m})},DracoDecoderModule(e)});break;case"decode":const c=s.buffer,l=s.taskConfig;n.then(h=>{const m=h.draco,u=new m.Decoder;try{const g=t(m,u,new Int8Array(c),l),E=g.attributes.map(b=>b.array.buffer);g.index&&E.push(g.index.array.buffer),self.postMessage({type:"decode",id:s.id,geometry:g},E)}catch(g){console.error(g),self.postMessage({type:"error",id:s.id,error:g.message})}finally{m.destroy(u)}});break}};function t(o,s,c,l){const h=l.attributeIDs,m=l.attributeTypes;let u,g;const E=s.GetEncodedGeometryType(c);if(E===o.TRIANGULAR_MESH)u=new o.Mesh,g=s.DecodeArrayToMesh(c,c.byteLength,u);else if(E===o.POINT_CLOUD)u=new o.PointCloud,g=s.DecodeArrayToPointCloud(c,c.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!g.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+g.error_msg());const b={index:null,attributes:[]};for(const p in h){const d=self[m[p]];let x,A;if(l.useUniqueIDs)A=h[p],x=s.GetAttributeByUniqueId(u,A);else{if(A=s.GetAttributeId(u,o[h[p]]),A===-1)continue;x=s.GetAttribute(u,A)}const T=a(o,s,u,p,d,x);p==="color"&&(T.vertexColorSpace=l.vertexColorSpace),b.attributes.push(T)}return E===o.TRIANGULAR_MESH&&(b.index=i(o,s,u)),o.destroy(u),b}function i(o,s,c){const h=c.num_faces()*3,m=h*4,u=o._malloc(m);s.GetTrianglesUInt32Array(c,m,u);const g=new Uint32Array(o.HEAPF32.buffer,u,h).slice();return o._free(u),{array:g,itemSize:1}}function a(o,s,c,l,h,m){const u=c.num_points(),g=m.num_components(),E=r(o,h),b=g*h.BYTES_PER_ELEMENT,p=Math.ceil(b/4)*4,d=p/h.BYTES_PER_ELEMENT,x=u*b,A=u*p,T=o._malloc(x);s.GetAttributeDataArrayForAllPoints(c,m,E,x,T);const U=new h(o.HEAPF32.buffer,T,x/h.BYTES_PER_ELEMENT);let L;if(b===p)L=U.slice();else{L=new h(A/h.BYTES_PER_ELEMENT);let I=0;for(let v=0,M=U.length;v<M;v++){for(let Y=0;Y<g;Y++)L[I+Y]=U[v*g+Y];I+=d}}return o._free(T),{name:l,count:u,itemSize:g,array:L,stride:d}}function r(o,s){switch(s){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}export{Ea as ACESFilmicToneMapping,vt as BackSide,Is as Box3,Pn as BoxGeometry,gp as CanvasTexture,vp as CircleGeometry,He as Color,Sp as CylinderGeometry,hp as DRACOLoader,ms as DirectionalLight,Pt as DoubleSide,Ep as DynamicDrawUsage,xp as Fog,pp as GLTFLoader,ii as Group,Mp as HemisphereLight,Tp as IcosahedronGeometry,Ca as InstancedMesh,It as Matrix4,dt as Mesh,ln as MeshBasicMaterial,kn as MeshStandardMaterial,Ai as Object3D,Do as PCFSoftShadowMap,Cr as PMREMGenerator,An as PerspectiveCamera,ua as PlaneGeometry,ba as PointLight,Pa as Quaternion,Ap as Raycaster,Hn as RepeatWrapping,dp as RoomEnvironment,Ga as RoundedBoxGeometry,Gt as SRGBColorSpace,ds as Scene,Rp as SphereGeometry,gs as TextureLoader,bp as TorusGeometry,mt as Vector2,Le as Vector3,fp as WebGLRenderer,up as mergeGeometries};
